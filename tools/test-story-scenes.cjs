// Run against both built pages on a local server, e.g. python3 -m http.server 8128
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROME || undefined});
  try {
    for (const path of ['', 'geonnen/']) {
      const page = await browser.newPage();
      await page.goto((process.env.GAME_URL || 'http://127.0.0.1:8128/') + path);
      const result = await page.evaluate(async sequel => {
        await GameArt.ready;
        sequel ? g2NewGame() : reset();
        const proto = CanvasRenderingContext2D.prototype, draw = proto.drawImage;
        let background = false, stage, count = 0;
        const replaced = new Set(), errors = [...GameArt.errors];
        proto.drawImage = function(image,...args) {
          if(stage === 'background' && image.src) {
            background = true;
            if(/story-[ab]\.webp$/.test(image.src)) replaced.add(M.id);
          }
          return draw.apply(this,arguments);
        };
        const hits = new Set(), prop = SceneryArt.prop;
        SceneryArt.prop = function(ctx,kind,x,y) {
          const ok = prop.apply(this,arguments);
          if(ok && M.id === 'hf_inkback') hits.add(kind+'@'+x);
          return ok;
        };
        for(const id of Object.keys(MAPS)) {
          loadMap(id);
          lvKey = -1;
          renderLevel();
          for(const f of [.04,.5,.96]) {
            const cam = {x:Math.max(0,Math.round((M.cols*TS-W)*f)),
              y:Math.max(0,Math.min(M.rows*TS-H,((M.start?.r??M.rows-3)+1)*TS-198))};
            background = false;
            stage = 'background';
            drawBG(cam);
            stage = 'world';
            if(!background) errors.push(id);
            g.drawImage(lvCanvas,-cam.x,-cam.y);
            drawWorldThings(cam);
            count++;
          }
        }
        for(const [c,kind] of MAPS.hf_inkback.props)
          if(!hits.has(kind+'@'+c*TS)) errors.push('hf_inkback '+c);
        return {errors,count,replaced:replaced.size};
      }, Boolean(path));
      console.log(path || 'sun1',result);
      assert.deepEqual(result.errors,[]);
      assert.equal(result.replaced,path ? 18 : 5);
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1});
