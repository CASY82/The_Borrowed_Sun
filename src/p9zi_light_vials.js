/* ===== 빛병 단계 늘리기 =====
   광 최대치가 레벨·능력치로 60을 훌쩍 넘게 되어, 60 넘게 채우는 빛병을 단계별로 더한다.
   · 마을 상점: 그 마을 몬스터 레벨에 맞는 빛병 두 단계를 판다(어느 상점이든).
   · 몬스터: 레벨에 맞는 빛병을 조금 떨군다.
   · 2번 키: 모자란 광을 채우는 가장 작은 빛병을 알아서 고른다(없으면 가장 큰 것).
   빛병은 빚을 갚지 않는다(빚은 R 갚기로만 준다) — 설명 문구도 그에 맞춘다. */
const LIGHT_VIALS=[
 ['mp5','맑은 빛병',100,260,18,['#f4fff0','#a8f0a0','#3a8a3a'],80],
 ['mp6','등불 빛병',150,620,40,['#fff4e0','#ffb860','#a8601a'],35],
 ['mp7','해조각 빛병',220,1350,70,['#fff8d0','#ffd030','#b07a00'],0],
 ['mp8','정오의 빛병',320,2700,110,['#f0f8ff','#78c8ff','#1a5aa8'],195],
 ['mp9','한낮 빛병',450,5200,160,['#fbf0ff','#d890ff','#6a2aa8'],265],
 ['mp10','만광 빛병',650,9800,210,['#ffffff','#fff0a0','#c8a020'],-1],
];
for(const [id,name,L,price,lv,color] of LIGHT_VIALS)ITEMS[id]={name,type:'use',icon:'vial',color,heal:{L},price,vialLv:lv,desc:'광을 '+L+' 채운다 · Lv'+lv+' 무렵 마을에서 판다'};
/* 예전 빛병 설명: 빚을 먼저 갚지 않는다 */
for(const it of Object.values(ITEMS))if(it&&it.type==='use'&&it.heal&&it.heal.L&&it.desc)it.desc=it.desc.replace(/\s*\(?빚을? 먼저 갚(는다|음)\)?|\.?\s*빚부터 갚는다/g,'').trim()||('광을 '+it.heal.L+' 채운다');

/* 그 레벨에 맞는 빛병 */
function vialsForLv(L){const ok=LIGHT_VIALS.filter(v=>v[4]<=L);return ok.slice(-2).map(v=>v[0]);}
const _tradeRows_lv=tradeRows;tradeRows=function(tab){const rows=_tradeRows_lv(tab);if(tab!=='buy'||S.win!=='shop'||!M)return rows;
  const L=(typeof isHuntHub==='function'&&isHuntHub(M.id))?S.lv:((typeof villageMobLv==='function'?villageMobLv(M.id):null)??S.lv);const have=new Set(rows.map(r=>r.id));
  /* 물약 줄 바로 뒤(장비 앞)에 끼운다 */
  let at=0;rows.forEach((r,i)=>{const it=ITEMS[r.id];if(it&&it.heal)at=i+1;});
  const add=vialsForLv(L).filter(id=>!have.has(id)).map(id=>({id}));rows.splice(at,0,...add);return rows;};

/* 몬스터 드롭 */
for(const m of Object.values(MOBS)){if(!m||!m.lv||!m.drops||m.vk==='boss')continue;const v=LIGHT_VIALS.filter(x=>x[4]<=m.lv).pop();if(!v)continue;
  if(!m.drops.some(d=>d[0]===v[0]))m.drops.push([v[0],0.035]);}

/* 2번 키: 알맞은 빛병 고르기 */
function mpPick(){const u=S.inv.use,ch=A(),miss=Math.max(0,Lmx(ch)-ch.L);
  const own=Object.keys(u).filter(k=>u[k]>0&&ITEMS[k]&&ITEMS[k].heal&&ITEMS[k].heal.L&&!ITEMS[k].heal.hp).sort((a,b)=>ITEMS[a].heal.L-ITEMS[b].heal.L);
  if(!own.length)return u.mp1||!u.mp2?'mp1':'mp2';return own.find(k=>ITEMS[k].heal.L>=miss)||own[own.length-1];}

/* 아이콘: 등대 기름(mp4) 그림을 색만 바꿔 쓴다 + 채우는 양 표시 */
{const cache={},HUE={mp5:80,mp6:-25,mp7:0,mp8:170,mp9:250,mp10:0};const _icon_lv=icon;
 icon=function(id){const k=iid(id),it=ITEMS[k];if(!it||it.icon!=='vial')return _icon_lv(id);if(cache[k])return cache[k];
  const base=_icon_lv('mp4');const big=base&&base.width>=48;const c=mkC(64,64),x=c.getContext('2d');
  try{x.filter='hue-rotate('+HUE[k]+'deg)'+(k==='mp10'?' saturate(.35) brightness(1.25)':k==='mp7'?' saturate(1.4)':'');}catch(e){}
  x.imageSmoothingEnabled=!!big;x.drawImage(base,0,0,64,64);x.filter='none';
  const lab=String(it.heal.L);x.font='bold 15px sans-serif';const w=x.measureText(lab).width+7;x.fillStyle='rgba(10,16,26,.9)';x.fillRect(0,0,w,18);x.fillStyle='#fff0bb';x.fillText(lab,3,14);
  if(big)cache[k]=c;return c;};}
