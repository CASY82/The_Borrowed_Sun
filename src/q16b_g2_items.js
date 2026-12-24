/* 2탄 아이템 전용화: 새벽 장비 6단계 × 5부위, 2탄 물약(이름·모양), 동료/새벽 장비 상점 창.
   1탄 장비·물약 정의는 1탄 산출물에서 그대로이고, 이 파일은 2탄 산출물에만 들어간다. */
const G2_DGEAR=[
  /* [단계, 요구 레벨, 지역 색, 무기(장갑), 모자, 옷, 신발, 반지] — 몹 레벨로 단계가 정해진다 */
  [1,5,['#ffe6b0','#e0a050','#7a4a1a'],'등잔 기름 먹인 장갑','등대지기 두건','방파제 바람막이','갯바위 장화','등대 열쇠 고리'],
  [2,12,['#d8e0ff','#5a6aa8','#1a2040'],'먹물 밴 서기 장갑','장부청 서기 모자','소매 토시 서기 옷','계단 닳은 구두','도장 끈 반지'],
  [3,20,['#eaf8ff','#8ac0e0','#2a4a6a'],'서리 엮은 장갑','침묵의 관 털모자','얼음길 누비옷','미끄럼 막이 신','산호 조각 반지'],
  [4,30,['#ffe2a8','#d08a2a','#5a3208'],'뼈배 노잡이 장갑','공허 바람 두건','호박 비늘 외투','뼈배 갑판 신','거품 고리'],
  [5,40,['#ffd8d0','#c8343a','#4a1014'],'벌린 매듭 장갑','란 기록관 모자','셈 없는 기록 옷','도장 흙 신','끝이 벌어진 동그라미'],
  [6,50,['#f0eef8','#a8a0c8','#3a3450'],'이름 부르는 장갑','메아리 두건','바닥 켜 외투','소리 자국 신','「또 와」 고리']];
const G2_DSLOT=['weapon','hat','coat','boots','ring'],G2_DGEAR_ID={};
for(const [tier,lv,col,...rest] of G2_DGEAR){const names=rest.slice(0,5);
  G2_DSLOT.forEach((slot,i)=>{const id='g2_d'+tier+'_'+slot,r=refGear(slot,Math.max(lv,5));const f=slot==='weapon'?.8:.75;
    const stats=scaleStats(r.stats||{},f);if(slot==='weapon'&&!stats.atk)stats.atk=10+lv*3;if(!Object.keys(stats).length)Object.assign(stats,slot==='ring'?{hp:20+lv*8}:{def:3+lv,hp:15+lv*6});
    ITEMS[id]={name:names[i],type:'equip',slot,who:'seon',icon:slot==='weapon'?'pouch':slot,color:col,reqLv:lv,stats,price:Math.round((r.price||1000)*.4),
      desc:'새벽 장비 '+tier+'단계 · '+['루센 등대','장부청','이렌·얼음길','바깥·뼈배','란','메아리·바닥'][tier-1]+' 사냥터와 상점에서 얻는다'};
    (G2_DGEAR_ID[tier]=G2_DGEAR_ID[tier]||[]).push(id);});}
/* 사냥터 몹이 자기 지역 단계의 새벽 장비를 떨어뜨린다 (일반 0.6%, 강한 몹 3%, 사냥터 주인 1개 보장은 harvest에서) */
for(const k in MOBS){if(!/^g_/.test(k))continue;const d=MOBS[k];const row=G2_DGEAR.filter(r=>r[1]<=d.lv).pop();if(!row)continue;
  d.drops=(d.drops||[]).slice();const big=/store|heart|fb|mb|oldsun|semtl/.test(k);for(const id of G2_DGEAR_ID[row[0]])d.drops.push([id,big?0.03:0.006]);d.g2dt=row[0];}
{const _hv=harvest;harvest=function(e,full){const was=e.gone;_hv(e,full);if(was||!g2On()||!e.fboss||!e.d.g2dt)return;
  const L=G2_DGEAR_ID[e.d.g2dt],id=L[Math.floor(Math.random()*L.length)];if(addItem(id,1))toast('사냥터 주인이 남긴 새벽 장비 · '+ITEMS[id].name,2.4);};}
DropSources.rules.push(id=>/^g2_d\d_/.test(id)&&{hit:l=>l.kind==='field'&&(G2_DGEAR_ID[l.d.g2dt]||[]).includes(id),note:''});/* 도감: 사냥터 주인이 남기는 것 */
/* 2탄 물약: 같은 회복 칸을 쓰되 이름과 빛깔은 「건넨 해」 세계 것으로 */
const G2_POT={hp1:['등대 보리차',['#ffd8a0','#d08a4a','#6a3a10'],'미루가 끓여 둔 보리차. 따뜻하다'],hp2:['넬의 해초국',['#d8f0c0','#6aa04a','#2a4a1a'],'루센 부엌의 국 한 그릇'],
  hp3:['이렌 산호죽',['#ffd0d8','#e06a7a','#7a2a34'],'이렌 일곱째 집의 산호죽'],hp4:['첫 등대의 온기',['#fff2c8','#ffb84a','#8a4a10'],'건넨 것의 색 — 따뜻하다'],
  mp1:['작은 빛 방울',['#fffbe0','#ffe070','#a87a10'],'손바닥에 받은 작은 빛'],mp2:['호박빛 병',['#ffe8b8','#e0a040','#7a4a10'],'고이지 않게 흔들어 마신다'],
  mp3:['렌즈에 모은 빛',['#e8f6ff','#8ad0ff','#2a5a8a'],'렌즈 탑에서 모아 온 빛'],mp4:['처음의 빛 한 줌',['#ffffff','#fff0a0','#c8a040'],'처음에서 건너온 빛']};
for(const id in G2_POT){const it=ITEMS[id];if(!it)continue;const [n,c,d]=G2_POT[id];ITEMS[id]=Object.assign({},it,{name:n,color:c,icon:'potion',desc:d+' · '+it.desc});}
/* 상점: 대화 선택지가 화면 밖으로 넘치던 동료 장비 목록을 상점 창으로 */
function g2ShopList(tier){const ks=['orb','ledger','tidebow','hammer'];if((S.g2.rost||[]).includes('kkotdam'))ks.push('lensblade');
  const mate=ks.map(k=>'g2m_'+k+'_0'+tier).concat(['g2m_lcoat_0'+tier,'g2m_hcoat_0'+tier,'g2m_kp_0'+tier]).filter(id=>ITEMS[id]);
  const dt=Math.min(6,Math.max(1,tier+(S.lv>=40?1:0))),dawn=[];for(let t=1;t<=dt;t++)if(t>=dt-1)dawn.push(...G2_DGEAR_ID[t]);
  const pots=['hp1','mp1','hp2','mp2'].concat(S.lv>=25?['hp3','mp3']:[],S.lv>=45?['hp4','mp4']:[]);
  return pots.concat(dawn.filter(id=>ITEMS[id].reqLv<=S.lv+5),mate);}
g2MateShop=function(tier,who){S.shopList=g2ShopList(tier);S.shopTab='buy';S.tradePages={};S.win='shop';S.g2.shopWho=who||'';};
/* 새벽 장비는 레벨만 본다 (새벽은 힘·민첩보다 건넴으로 자란다) */
{const _gr=gearRequirements;gearRequirements=function(it){const r=_gr(it);if(it&&it.desc&&/^새벽 장비/.test(it.desc))return {lv:r.lv,str:0,dex:0};return r;};}
