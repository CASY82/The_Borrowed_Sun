/* Each awakening has its own visual path; authored prerequisites and level gates stay intact. */
const AW_IDENTITY={
 seon:{aw1:'렌즈지기 · 빛을 모으다',aw2:'되돌림 빛 · 어둠을 가르다',aw3:'건네는 해 · 빛을 나누다'},
 bran:{aw1:'집행관 · 사슬을 뻗다',aw2:'청산인 · 빚을 저울질하다',aw3:'첫 보증인 · 함께 짊어지다'}
};
// Preserve level rows, prerequisites and branch selection. Each later awakening
// changes the horizontal flow for attack, defence and passive trees alike.
// 가운데 세 줄은 한 순서로 통째로 옮긴다. 줄마다 다르게 섞으면 선이 겹쳐, 필요 없는 스킬이 선행처럼 보인다.
for(const who of ['seon','bran'])for(const s of SKILLS[who]){
 if(s.tab!=='aw2'&&s.tab!=='aw3')continue;
 const stage=s.tab,source=s.col;
 const order=stage==='aw2'?[2,1,0]:s.row===0?[1,0,2]:s.row===4?[1,2,0]:[0,1,2];
 s.col=order[source];
}
(()=>{
 const atlas={seon:{file:'awakening-seon-v2.png'},bran:{file:'awakening-bran-v2.png'}},base=skIcon,cache={};
 const ids={seon:['s1_lens','s1_wick','s1_prism','s1_tower','s1_hone','s1_rings','s2_give','s2_reed','s2_unlent','s2_watch','s2_equinox','s2_ontime','s3_hand','s3_tag','s3_three','s3_pillar','s3_nokeep','s3_again'],
 bran:['b1_writ','b1_seal','b1_levy','b1_tag','b1_book','b1_all','b2_clear','b2_nofee','b2_offset','b2_joint','b2_settle','b2_forgive','b3_bond','b3_back','b3_cosign','b3_sign','b3_nextyr','b3_names']};
 const lookup={};for(const who of Object.keys(ids))ids[who].forEach((id,i)=>{if(SKILLS[who].some(s=>s.id===id))lookup[id]={who,i};});
 const ready=Promise.all(Object.entries(atlas).map(([who,sheet])=>new Promise(resolve=>{
  const im=sheet.im=new Image();im.onload=()=>{sheet.loaded=im.naturalWidth>0&&im.naturalHeight>0;resolve();};
  im.onerror=()=>{GameArt.errors.push(sheet.file);resolve();};im.src='./assets/'+sheet.file+'?v=2';
 })));
 skIcon=function(s){const item=lookup[s.id];if(!item)return base(s);const sheet=atlas[item.who];if(!sheet.loaded)return base(s);
  if(cache[s.id])return cache[s.id];const im=sheet.im,w=im.naturalWidth/6,h=im.naturalHeight/3,c=mkC(64,64),ctx=c.getContext('2d');
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(im,(item.i%6)*w,Math.floor(item.i/6)*h,w,h,0,0,64,64);return cache[s.id]=c;
 };
 GameArt.ready=Promise.all([GameArt.ready,ready]);GameArt.awakeningIcons={ids,lookup};
})();
