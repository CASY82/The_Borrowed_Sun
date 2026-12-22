/* 2탄 전용 배경·장비·스킬 이미지. 맵 충돌, 아이템 수치와 스킬 판정에는 관여하지 않는다. */
const G2ExpansionArt=(()=>{
  const previous=window.GameArt;
  const files={a:'g2-world-a-v1.png',b:'g2-world-b-v1.png',items:'g2-item-icons-v1.png',skills:'g2-skill-icons-v1.png',tiles:'g2-terrain-v1.png'};
  const images={};
  const ready=Promise.all(Object.entries(files).map(([key,file])=>new Promise(resolve=>{
    const im=images[key]=new Image();im.onload=()=>{if(key==='tiles')lvKey=-1;resolve();};im.onerror=()=>{previous.errors.push(file);resolve();};im.src='../assets/'+file;
  })));
  /* 1탄과 같은 장소는 이미 공개된 배경을 그대로 쓴다. */
  const reuse={g_ashisle:'ashisle',g_eira_hall:'eira_hall',g_eira_ice:'eira_ice',g_irene:'irene',g_iresea:'innersea',g_origin:'origin',g_shadow:'shadeworld'};
  const a=['g_lusen_spring','g_lusen_shut','g_pier','g_rocks','g_inkcanal','g_goim','g_stack','g_plaza','g_grayshore','g_harbor','g_ranport','g_rantower','g_cellar','g_lenstop','g_gold','g_saltplain'];
  const b=['g_ashisle','g_shadow','g_origin','g_eira_hall','g_iresea','g_irene','g_voiddeck','g_voidedge','g_voidfloor','g_inside','g_dock','g_archive'];
  const lookup={};a.forEach((id,n)=>lookup[id]=['a',n]);b.forEach((id,n)=>lookup[id]=['b',n]);
  const skillNames=['hand','pull','chain','tower','spark','sun','shield','eye','loop','stamp','arc','flame','feather','bell','heart','boot','beam','shout','orb','drop','wave','snow','bolt','star','rain','starfall','swirl','fan','shadowh','ledgerx','hammer','chainx','tflame','halo','lantern','knotx'];
  const skillIndex=Object.fromEntries(skillNames.map((name,n)=>[name,n]));
  const itemKind={orb:2,ledger:3,tidebow:4,hammer:5,lensblade:6,light:7,heavy:8,kp:9};
  const cachedItems={},cachedSkills={};
  function rect(im,n,cols,rows){const x=Math.round(n%cols*im.naturalWidth/cols),y=Math.round(Math.floor(n/cols)*im.naturalHeight/rows);
    return [x,y,Math.round((n%cols+1)*im.naturalWidth/cols)-x,Math.round((Math.floor(n/cols)+1)*im.naturalHeight/rows)-y];}
  function cell(im,n,cols,rows,size){if(!im?.naturalWidth)return null;const canvas=mkC(size,size),ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.drawImage(im,...rect(im,n,cols,rows),0,0,size,size);return canvas;}
  function background(ctx,id,cam,mw,mh,bright){const original=reuse[id];if(original&&previous.hasBackground(original))return previous.background(ctx,original,cam,mw,mh,bright);
    const entry=lookup[id],im=entry&&images[entry[0]];if(!entry||!im?.naturalWidth)return previous.background(ctx,id,cam,mw,mh,bright);
    const src=rect(im,entry[1],4,entry[0]==='a'?4:3),sw=src[2]*.96,sh=src[3]*.96;
    const px=Math.max(0,Math.min(1,cam.x/Math.max(1,mw-480))),py=Math.max(0,Math.min(1,cam.y/Math.max(1,mh-270)));
    ctx.save();ctx.drawImage(im,src[0]+(src[2]-sw)*px,src[1]+(src[3]-sh)*py,sw,sh,0,0,480,270);
    ctx.fillStyle=`rgba(4,8,18,${.08+.1*(1-(bright||0))})`;ctx.fillRect(0,0,480,270);ctx.restore();
  }
  window.GameArt={...previous,ready:Promise.all([previous.ready,ready]),background,
    hasBackground(id){const original=reuse[id];return !!(original&&previous.hasBackground(original))||!!(lookup[id]&&images[lookup[id][0]]?.naturalWidth)||previous.hasBackground(id);}};
  const priorIcon=icon;
  icon=function(id){const key=typeof iid==='function'?iid(id):id,it=ITEMS[key];if(!it)return priorIcon(id);
    let n=null;if(key==='g2_glove0')n=0;else if(key==='g2_myth_hand')n=1;
    else if(key.startsWith('g2m_ex_'))n=key.includes('miru')?11:key.includes('tesa')?12:10;
    else if(key.startsWith('g2m_'))n=itemKind[it.kind]??(it.mslot==='mc'?(it.kind==='heavy'?8:7):it.mslot==='mk'?9:null);
    if(n==null)return priorIcon(id);return cachedItems[key]||(cachedItems[key]=cell(images.items,n,4,4,48))||priorIcon(id);
  };
  const priorSkillIcon=skIcon;
  skIcon=function(s){if(!s||!SKILLS.seon.includes(s))return priorSkillIcon(s);
    const n=skillIndex[s.ic];if(n==null)return priorSkillIcon(s);
    return cachedSkills[s.id]||(cachedSkills[s.id]=cell(images.skills,n,6,6,64))||priorSkillIcon(s);
  };
  /* 동료 기술 나무도 도형 글리프 대신 같은 그림 시트의 의미별 아이콘을 쓴다. */
  const previousNodeIcon=g2NodeIcon;
  const mateCells={miru:[6,18,14,16,15,35,34,5,6],tesa:[29,29,7,16,29,8,23,7,29],ina:[20,8,17,8,16,28,23,17,20],goram:[11,11,6,30,14,30,11,6,11]};
  g2NodeIcon=function(mid,k,x,y){const cells=mateCells[mid],n=cells?.[k+1],im=images.skills;
    if(n==null||!im?.naturalWidth)return previousNodeIcon(mid,k,x,y);
    u.imageSmoothingEnabled=false;u.drawImage(im,...rect(im,n,6,6),x,y,32,32);
  };
  /* 충돌 격자는 보존하고 시각 타일만 이미지로 덮는다. 정적 레벨 캔버스를 다시 만든 경우에만 실행. */
  const previousRenderLevel=renderLevel;
  renderLevel=function(){const oldKey=lvKey;previousRenderLevel();const im=images.tiles;
    if(!g2On()||!im?.naturalWidth||oldKey===lvKey)return;
    const ctx=lvCanvas.getContext('2d');ctx.save();ctx.imageSmoothingEnabled=false;
    const ice=M.theme.includes('ice')||M.theme==='g_eira_hall';
    const amber=['g_goim','g_gold','g_stack'].includes(M.theme);
    const deck=['g_voiddeck','g_pier','g_dock','g_ranport','g_harbor','g_inside'].includes(M.theme);
    for(let r=0;r<M.rows;r++)for(let c=0;c<M.cols;c++){
      const t=M.grid[r][c],above=r>0?M.grid[r-1][c]:'.';let n;
      if(t==='#')n=ice?5:amber?7:above==='#'?1:0;
      else if(t==='=')n=deck?6:2;
      else if(t==='H')n=3;
      else if(t==='|')n=4;
      else continue;
      const source=rect(im,n,4,2),crop=(n===0||n===2||n===5||n===6||n===7)?0.43:0;
      ctx.drawImage(im,source[0],source[1]+source[3]*crop,source[2],source[3]*(1-crop),c*TS,r*TS,TS,TS);
    }
    ctx.restore();
  };
  return {files,lookup,reuse,skillIndex,itemKind,ready};
})();
