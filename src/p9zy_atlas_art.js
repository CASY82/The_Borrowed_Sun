/* 지도 배경만 이미지로 교체한다. 좌표·현재 위치·툴팁·이동은 기존 drawAtlas 그대로. */
const AtlasArt={};
for(const [key,file] of [['arta','atlas-arta-v1.png'],['hunt','atlas-hunt-v1.png'],['expanded','atlas-expanded-v1.png']]){
  const im=new Image();im.onload=()=>{atStoryBase.art=null;atHuntBase.art=null;if(typeof g2AtBase==='function')g2AtBase.art=null;};
  im.onerror=()=>{if(typeof GameArt!=='undefined')GameArt.errors.push(file);};im.src='./assets/'+file;AtlasArt[key]=im;
}
const _atlasHuntBase=atHuntBase,_atlasStoryBase=atStoryBase;
atHuntBase=function(){const im=AtlasArt.hunt;if(!im.naturalWidth)return _atlasHuntBase();if(atHuntBase.art)return atHuntBase.art;
  const cv=mkC(AT_W,AT_H),x=cv.getContext('2d');x.drawImage(im,0,0,AT_W,AT_H);
  /* 뱃길과 구간 연결선은 기존 데이터에서 다시 그려 이미지 위에 남긴다. */
  for(let i=0;i<AT_HUB_POS.length-1;i++)atDots(x,AT_HUB_POS[i],AT_HUB_POS[i+1],'#d4c39b',4);
  const nodes=atHuntNodes();for(const n of nodes){if(n.kind==='in'||n.kind==='dun'||n.kind==='evt'){
    const h=nodes.find(o=>o.kind==='hub'&&o.hub===n.hub);atDots(x,[h.x,h.y],[n.x,n.y],'#fff0c6',2);
  }else if(n.kind==='mid'||n.kind==='boss'){
    const p=nodes.find(o=>o.band===n.band&&o.k===n.k-1);if(p)atDots(x,[p.x,p.y],[n.x,n.y],'#fff0c6',2);
  }}return atHuntBase.art=cv;};
atStoryBase=function(){const im=AtlasArt.arta;if(!im.naturalWidth)return _atlasStoryBase();if(atStoryBase.art)return atStoryBase.art;
  const cv=mkC(AT_W,AT_H),x=cv.getContext('2d');x.drawImage(im,0,0,AT_W,AT_H);
  for(let i=0;i<13;i++)atDots(x,AT_STORY[i].slice(1),AT_STORY[i+1].slice(1),'#ffe2a0',2);
  return atStoryBase.art=cv;};
