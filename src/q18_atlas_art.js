/* 2탄은 1탄 아르타 그림을 그대로 축소 배치하고, 그 바깥 세계만 확장한다. */
const _g2PixelBase=g2AtBase;
g2AtBase=function(){const world=AtlasArt.expanded,arta=AtlasArt.arta;
  if(!world.naturalWidth||!arta.naturalWidth)return _g2PixelBase();
  const stage=g2AtStage(),rev=g2AtRev(),key=stage+':'+rev+':'+(chDone('g2c11')?1:0);
  g2AtBase.art=g2AtBase.art||{};if(g2AtBase.art[key])return g2AtBase.art[key];
  const cv=mkC(AT_W,AT_H),x=cv.getContext('2d');x.drawImage(world,0,0,AT_W,AT_H);
  /* 같은 아르타 이미지를 사용한다. 해안 밖은 다른 세계 이미지가 이어진다. */
  x.save();x.beginPath();x.ellipse(329,125,87,61,0,0,Math.PI*2);x.clip();x.drawImage(arta,0,0,arta.naturalWidth,arta.naturalHeight,242,64,174,122);x.restore();
  /* 공허는 이야기 진행에 따라 줄어들고 마지막에는 사라진다. */
  const sizes=[[74,52],[56,40],[38,28],[0,0]],r=sizes[stage];
  if(r[0]){x.save();x.globalAlpha=.85;x.fillStyle='#383b49';x.beginPath();x.ellipse(196,100,r[0],r[1],0,0,Math.PI*2);x.fill();x.restore();}
  else{x.fillStyle='#142438';x.beginPath();x.ellipse(196,100,52,32,0,0,Math.PI*2);x.fill();}
  /* 단계에 맞는 항로와 네 세계의 열린 원을 이미지 위에 다시 놓는다. */
  const keys=['first','ran','nox','kanon'],ring=keys.map(g2AtPos);
  for(let i=0;i<keys.length;i++){if(!g2AtShown(keys[i])||!g2AtShown(keys[(i+1)%4]))continue;
    if(!chDone('g2c11')&&(i===0||i===1))continue;if(i===3&&chDone('g2c11'))continue;
    atDots(x,ring[i],ring[(i+1)%4],chDone('g2c11')?'#fff0c0':'#aa9e90',4);}
  return g2AtBase.art[key]=cv;};
