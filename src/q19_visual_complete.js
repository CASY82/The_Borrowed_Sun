/* 2탄의 신규 인물·장비·재료·물약 이미지를 기존 렌더링 경로에 연결한다. 몬스터는 건드리지 않는다. */
const G2Visual=(()=>{
  const prior=window.GameArt,files={a:'g2-npc-a-v1.png',b:'g2-npc-b-v1.png',gear:'g2-dawn-gear-v1.png',material:'g2-materials-v1.png',use:'g2-consumables-v1.png'},images={},cache={};
  const ready=Promise.all(Object.entries(files).map(([k,file])=>new Promise(resolve=>{
    const im=images[k]=new Image();im.onload=()=>{if(k==='gear'||k==='material'||k==='use')for(const id in cache)delete cache[id];resolve();};
    im.onerror=()=>{prior.errors.push(file);resolve();};im.src='../assets/'+file;
  })));
  const a=['pori','gelda','durnan','g2scribe','haze','kedal','oberlin','donma','yor','eiramourner','nelkid','serafin','kkotdam','ranp','ranchild','kkotmom'];
  const b=['lenskeeper','g2vend4','dura','hern','noxlens','g2vend2','g2vend3','dawn19','ina','goram','echo','noxscribe','mshade','bran2','lena2','g2rec_special'];
  const people={};a.forEach((id,n)=>people[id]=['a',n]);b.forEach((id,n)=>people[id]=['b',n]);
  for(const [id,nm] of Object.entries(people))if(!prior.heights[id])prior.heights[id]=id==='kkotdam'||id==='echo'||id==='pori'||id==='ranchild'||id==='nelkid'?27:37;
  prior.heights.dawn=32;prior.heights.tesa=38;
  const resolve=id=>people[id]?id:/^g2rec\d+$/.test(id)?'g2scribe':null;
  window.GameArt={...prior,ready:Promise.all([prior.ready,ready]),heights:prior.heights,
    has(id){if(id==='dawn')return prior.has('seon');if(id==='tesa')return prior.has('g2_tesa');
      const key=resolve(id),entry=key&&people[key];return !!(entry&&images[entry[0]]?.naturalWidth)||prior.has(id);},
    draw(ctx,id,x,y,key='idle',time=0,face=1,height){const name=resolve(id),entry=name&&people[name],im=entry&&images[entry[0]];
      if(id==='seon'&&S.g2?.pov&&!['dawn','seon'].includes(S.g2.pov))return this.draw(ctx,S.g2.pov,x,y,key,time,face,height);
      if(id==='dawn')return prior.draw(ctx,'seon',x,y,key,time,face,height||32);
      if(id==='tesa')return prior.draw(ctx,'g2_tesa',x,y,key,time,face,height||38);
      if(!im?.naturalWidth)return prior.draw(ctx,id,x,y,key,time,face,height);
      const sw=im.naturalWidth/4,sh=im.naturalHeight/4,n=entry[1],h=height||prior.heights[id]||prior.heights[name]||37,w=h*sw/sh;
      ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(face,1);ctx.imageSmoothingEnabled=false;
      ctx.drawImage(im,n%4*sw,Math.floor(n/4)*sh,sw,sh,-w/2,-h,w,h);ctx.restore();}
  };
  if(GameArt.storyCast)for(const id of Object.keys(people).concat(['dawn','tesa']))if(!GameArt.storyCast.ids.includes(id))GameArt.storyCast.ids.push(id);
  const earlier=icon,slots={weapon:0,hat:1,coat:2,boots:3,ring:4},materials=G2_FIELDS15.map(row=>row[2]),potions=['hp1','hp2','hp3','hp4','mp1','mp2','mp3','mp4'];
  function cell(im,n,cols,rows){if(!im?.naturalWidth)return null;const c=mkC(32,32),x=c.getContext('2d'),sw=im.naturalWidth/cols,sh=im.naturalHeight/rows;
    x.imageSmoothingEnabled=true;x.drawImage(im,n%cols*sw,Math.floor(n/cols)*sh,sw,sh,0,0,32,32);return c;}
  icon=function(id){const key=typeof iid==='function'?iid(id):id;let im,n,cols,rows;
    const match=/^g2_d([1-6])_(weapon|hat|coat|boots|ring)$/.exec(key);
    if(match){im=images.gear;n=(+match[1]-1)*6+slots[match[2]];cols=rows=6;}
    else if(materials.includes(key)){im=images.material;n=materials.indexOf(key);cols=5;rows=3;}
    else if(potions.includes(key)){im=images.use;n=15+potions.indexOf(key);cols=6;rows=4;}
    else return earlier(id);
    return cache[key]||(cache[key]=cell(im,n,cols,rows))||earlier(id);
  };
  return {people,materials,potions,files,ready};
})();
