// 살구꽃 배 전용. 갑판과 선창을 월드 좌표에 고정해 사다리에서도 두 층을 함께 그린다.
(function(){
  const ship = new Image(), original = drawBG;
  ship.src = './assets/story/apricot.webp';
  drawBG = function(cam){
    if(M.id !== 'p2c2ship' || !ship.complete || !ship.naturalWidth) return original(cam);
    const deck = 12*TS, floor = 19*TS, width = M.cols*TS;
    g.save();
    g.imageSmoothingEnabled = false;
    g.fillStyle = '#100c0c';
    g.fillRect(0,0,W,H);
    // Slow sky scroll keeps one moon and one main mast along the entire route.
    const x = Math.round(cam.x*(W-600)/(width-W));
    g.drawImage(ship,0,0,1536,490,x,-cam.y,600,deck);
    // Alternate mirrored bays so adjoining planks meet without a hard seam.
    for(let i=0;i<4;i++){
      const w = width/4, left = i*w-cam.x;
      if(left+w<0 || left>W) continue;
      g.save();
      g.translate(left+(i%2?w:0),deck-cam.y);
      if(i%2) g.scale(-1,1);
      g.drawImage(ship,0,512,1536,497,0,0,w,floor-deck);
      g.restore();
    }
    g.restore();
  };
})();
