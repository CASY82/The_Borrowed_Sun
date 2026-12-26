/* 2탄 전용 배경·장비·스킬 이미지. 맵 충돌, 아이템 수치와 스킬 판정에는 관여하지 않는다. */
const G2ExpansionArt=(()=>{
  const previous=window.GameArt;
  const files={a:'g2-world-a-v1.png',b:'g2-world-b-v1.png',items:'g2-item-icons-v1.png',skills:'g2-skills-v2.png',tiles:'g2-terrain-v1.png'};
  const images={};
  const ready=Promise.all(Object.entries(files).map(([key,file])=>new Promise(resolve=>{
    const im=images[key]=new Image();im.onload=()=>{if(key==='tiles')lvKey=-1;resolve();};im.onerror=()=>{previous.errors.push(file);resolve();};im.src='../assets/'+file;
  })));
  /* 1탄과 같은 장소는 이미 공개된 배경을 그대로 쓴다. */
  const reuse={g_ashisle:'ashisle',g_eira_hall:'eira_hall',g_eira_ice:'eira_ice',g_irene:'irene',g_iresea:'innersea',g_origin:'origin',g_shadow:'shadeworld'};
  const a=['g_lusen_spring','g_lusen_shut','g_pier','g_rocks','g_inkcanal','g_goim','g_stack','g_plaza','g_grayshore','g_harbor','g_ranport','g_rantower','g_cellar','g_lenstop','g_gold','g_saltplain'];
  const b=['g_ashisle','g_shadow','g_origin','g_eira_hall','g_iresea','g_irene','g_voiddeck','g_voidedge','g_voidfloor','g_inside','g_dock','g_archive'];
  const lookup={};a.forEach((id,n)=>lookup[id]=['a',n]);b.forEach((id,n)=>lookup[id]=['b',n]);
  // 스킬 순서와 공용 ic 값이 바뀌어도 같은 그림을 유지한다.
  const skillIndex={
    "palm":0, // 첫빛 던지기
    "push":1, // 빈손 치기
    "dayray":2, // 동트는 빛살
    "pull":3, // 끌어오는 손
    "circle":4, // 넓어지는 원
    "sunrise":5, // 해돋이
    "veil":6, // 빛 껍질
    "step2":7, // 엷은 걸음
    "fadeout":8, // 엷어지기
    "thread":9, // 매듭 실
    "refill":10, // 차오르는 빛
    "noshade":11, // 그림자 없는 시간
    "hookm":12, // 맨손
    "noon":13, // 손바닥의 정오
    "warmhand":14, // 따뜻한 손
    "keen":15, // 새벽별
    "knot":16, // 매듭 묶기
    "dayself":17, // 내 빛
    "give1":18, // 한 결 건넴
    "share":19, // 몸빛 나눔
    "chaing":20, // 건넴 줄
    "carry":21, // 멀리 닿는 빛
    "lens":22, // 렌즈 한 줌
    "lend":23, // 손등 맞대기
    "remain":24, // 남은 불
    "exec":25, // 집행 표식
    "echo":26, // 되울림
    "again":27, // 또 와
    "d1b0_core":28, // 숯 원 던지기
    "d1b0_act":29, // 불붙은 고리
    "d1b0_sig":30, // 식지 않는 손
    "d1b0_ult":31, // 타오르는 원
    "d1b0_boost":32, // 짙은 숯
    "d1b0_act2":33, // 숯 기둥
    "d1b0_elp":34, // 오래 타는 숯
    "d1b0_sig2":35, // 불씨 나눔
    "d1b0_mas":36, // 숯 원 숙련
    "d1b0_combo":37, // 숯불 파문
    "d1b1_core":38, // 반딧불 튀기기
    "d1b1_act":39, // 반딧불 떼
    "d1b1_sig":40, // 반짝이는 손끝
    "d1b1_ult":41, // 밤바다 반딧불
    "d1b1_boost":42, // 밝은 꽁무니
    "d1b1_act2":43, // 반딧불 부채
    "d1b1_elp":44, // 찌릿한 빛
    "d1b1_sig2":45, // 감전 셈
    "d1b1_mas":46, // 반딧불 숙련
    "d1b1_combo":47, // 반딧불 파문
    "d1b2_core":48, // 새벽 물살
    "d1b2_act":49, // 얼음 고리
    "d1b2_sig":50, // 차가운 물때
    "d1b2_ult":51, // 얼어붙은 새벽 바다
    "d1b2_boost":52, // 짠 물
    "d1b2_act2":53, // 얼음 창
    "d1b2_elp":54, // 한기
    "d1b2_sig2":55, // 깨지는 얼음
    "d1b2_mas":56, // 새벽 물살 숙련
    "d1b2_combo":57, // 물살 파문
    "d2b0_core":58, // 렌즈 빛살
    "d2b0_act":59, // 박자 고리
    "d2b0_sig":60, // 한 박자 먼저
    "d2b0_ult":61, // 해를 멈추는 렌즈
    "d2b0_boost":62, // 한낮 렌즈
    "d2b0_act2":63, // 태양 창
    "d2b0_elp":64, // 열기
    "d2b0_sig2":65, // 그림자 없는 시간
    "d2b0_mas":66, // 렌즈 박자 숙련
    "d2b0_combo":67, // 렌즈 파문
    "d2b1_core":68, // 밤 긋기
    "d2b1_act":69, // 밤 웅덩이
    "d2b1_sig":70, // 밤을 걷는 손
    "d2b1_ult":71, // 해 뜨기 바로 전
    "d2b1_boost":72, // 진한 밤
    "d2b1_act2":73, // 밤비
    "d2b1_elp":74, // 스미는 밤
    "d2b1_sig2":75, // 얼룩 세기
    "d2b1_mas":76, // 짙은 밤 숙련
    "d2b1_combo":77, // 밤의 파문
    "d2b2_core":78, // 새벽 바람
    "d2b2_act":79, // 이른 회오리
    "d2b2_sig":80, // 맞바람
    "d2b2_ult":81, // 바다를 건너는 바람
    "d2b2_boost":82, // 날 선 바람
    "d2b2_act2":83, // 돌풍 화살
    "d2b2_elp":84, // 바람길
    "d2b2_sig2":85, // 바다 매
    "d2b2_mas":86, // 새벽 바람 숙련
    "d2b2_combo":87, // 돌풍의 눈
    "d3b0_core":88, // 건네는 작은 해
    "d3b0_act":89, // 셋이 도는 해
    "d3b0_sig":90, // 두 손에 쥔 해
    "d3b0_ult":91, // 봄
    "d3b0_boost":92, // 더 큰 해
    "d3b0_act2":93, // 해 그물
    "d3b0_elp":94, // 해의 열
    "d3b0_sig2":95, // 나눠 준 빛
    "d3b0_mas":96, // 건넨 해 숙련
    "d3b0_combo":97, // 해의 파문
    "d3b1_core":98, // 매듭 실 던지기
    "d3b1_act":99, // 묶고 당기기
    "d3b1_sig":100, // 놓지 않는 매듭
    "d3b1_ult":101, // 놓아두는 매듭
    "d3b1_boost":102, // 굵은 실
    "d3b1_act2":103, // 실 그물
    "d3b1_elp":104, // 조인 매듭
    "d3b1_sig2":105, // 풀린 실 감기
    "d3b1_mas":106, // 매듭 실 숙련
    "d3b1_combo":107, // 매듭 파문
    "d3b2_core":108, // 그림자 손
    "d3b2_act":109, // 따라오는 그림자
    "d3b2_sig":110, // 저무는 그림자
    "d3b2_ult":111, // 해거름
    "d3b2_boost":112, // 짙은 그림자
    "d3b2_act2":113, // 그림자 고리
    "d3b2_elp":114, // 드리운 그림자
    "d3b2_sig2":115, // 그림자 거두기
    "d3b2_mas":116, // 긴 그림자 숙련
    "d3b2_combo":117, // 그림자 파동
    "d1d_in":118, // 원 안으로
    "d1d_hand":119, // 숯 묻은 손
    "d1d_shell":120, // 두꺼운 껍질
    "d1d_breath":121, // 숨 고르기
    "d1d_less":122, // 작아진 틈
    "d1d_feet":123, // 엷은 발
    "d1d_open":124, // 벌어진 원
    "d1p_spark":125, // 첫 불씨
    "d1p_eye":126, // 맑은 눈
    "d1p_gather":127, // 빛 모으기
    "d1p_sure":128, // 망설임 없는 손
    "d1p_step":129, // 날랜 발
    "d1p_save":130, // 숯 아끼기
    "d1p_first":131, // 첫 원
    "d2d_board":132, // 빛 갑판
    "d2d_salt":133, // 소금 갑옷
    "d2d_firm":134, // 굳은 매듭
    "d2d_eye":135, // 밤 눈
    "d2d_body":136, // 밀물 같은 몸
    "d2d_keep":137, // 파수꾼의 끈기
    "d2d_lens":138, // 렌즈 껍질
    "d2p_dawn":139, // 동트는 힘
    "d2p_tide":140, // 조수 읽기
    "d2p_air":141, // 새벽 공기
    "d2p_edge":142, // 끝까지 비추기
    "d2p_noon":143, // 한낮의 눈
    "d2p_bell":144, // 제때 울리는 종
    "d2p_day":145, // 긴 낮
    "d3d_cross":146, // 새벽 바다 건너기
    "d3d_hold":147, // 손 맞잡기
    "d3d_warm":148, // 따뜻한 빛
    "d3d_full":149, // 가득 찬 손
    "d3d_armor":150, // 해의 갑옷
    "d3d_rise":151, // 다시 뜨는 빛
    "d3d_never":152, // 꺼지지 않는 해
    "d3p_self":153, // 제 이름으로
    "d3p_eye":154, // 세 세계의 눈
    "d3p_flow":155, // 흐르는 빛
    "d3p_every":156, // 고른 빛
    "d3p_step":157, // 가벼운 걸음
    "d3p_turn":158, // 다시 도는 해
    "d3p_mine":159, // 내 것인 빛
    "dm1_call":160, // 모두 앞으로
    "dm1_strike":161, // 한꺼번에
    "dm1_pair":162, // 손에 손
    "dm1_guard":163, // 뒤로 물러서
    "dm1_focus":164, // 같은 곳을 보다
    "dm1_ult":165, // 셋이 켜는 등
    "dm2_call":166, // 렌즈 박자 맞추기
    "dm2_strike":167, // 셈해 치기
    "dm2_pair":168, // 장부 나눠 들기
    "dm2_guard":169, // 뼈배에 태우기
    "dm2_focus":170, // 이름 불러 주기
    "dm2_ult":171, // 건넴 줄 셋
    "dm3_call":172, // 같이 건너자
    "dm3_strike":173, // 건넨 해 셋
    "dm3_pair":174, // 서로의 이름
    "dm3_guard":175, // 남는 사람
    "dm3_focus":176, // 끝이 벌어진 원
    "dm3_ult":177, // 봄이 오면
    "d1d_tog":178, // 같이 버티기
    "d1d_knot":179, // 매듭 방패
    "d1p_hunt":180, // 함께 사냥
    "d1p_hold":181, // 오래 쥔 빛
    "d2d_ledger":182, // 넉넉한 품
    "d2d_rope":183, // 밧줄 묶기
    "d2p_beat":184, // 박자 세기
    "d2p_long":185, // 긴 빛
    "d3d_names":186, // 이름을 아는 사이
    "d3d_stay":187, // 곁에 남기
    "d3p_give":188, // 건넨 것은
    "d3p_spring":189, // 오지 않은 봄
  };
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
    const n=skillIndex[s.id];if(n==null)return priorSkillIcon(s);
    return cachedSkills[s.id]||(cachedSkills[s.id]=cell(images.skills,n,16,15,64))||priorSkillIcon(s);
  };
  /* 동료 기술 나무도 도형 글리프 대신 같은 그림 시트의 의미별 아이콘을 쓴다. */
  const previousNodeIcon=g2NodeIcon;
  // 핵심 기술 1개 + 네 단계 두 갈래
  const mateCells={miru:190,tesa:199,ina:208,goram:217,kkotdam:226};
  g2NodeIcon=function(mid,k,x,y){const n=mateCells[mid]+k+1,im=images.skills;
    if(!Number.isInteger(n)||k< -1||k>7||!im?.naturalWidth)return previousNodeIcon(mid,k,x,y);
    u.imageSmoothingEnabled=false;u.drawImage(im,...rect(im,n,16,15),x,y,32,32);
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
  return {files,lookup,reuse,skillIndex,mateCells,itemKind,ready};
})();
