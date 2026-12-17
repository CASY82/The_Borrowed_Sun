/* ===== 스토리 클리어 보상 + 등급별 강화·주문서 한도 =====
   · 3부 12장(엔딩)을 끝내면 칭호 「장부를 덮은 사람」과 신화 등급 전용 무기(세온 갈고리·브란 사슬, Lv50)
     무기 능력치는 Lv80 기본 무기보다 조금 높게 — 사냥 구간 Lv80대까지 주 무기로 쓴다.
   · 강화 한도: 일반은 레벨대로(+5/+10/+15), 전설 +20, 신화 +30
   · 주문서 한도: 일반 10장, 전설 20장, 신화 30장 (p9ze scMax) */
/* 강화 한도 · +16~+30 확률 */
{const _cap=enCap;enCap=function(x){const it=ITEMS[iid(x)]||{};return it.mythic||it.tide?.crown?30:it.legend?20:_cap(x);};}
for(let n=15;n<30;n++){const s=Math.max(6,18-(n-15));EN_P[n]=[s,30,70-s];}

const CLR_COL=['#f8e8ff','#b05ae8','#3a0a5a'];
for(const [id,who,name,key,ab] of [
  ['clr_hook','seon','장부를 덮은 손 · 갈고리','dawn','기본 공격 4번째마다 앞으로 빛살이 뻗어 공격력의 300% 피해'],
  ['clr_chain','bran','장부를 덮은 손 · 사슬','writ','적을 쓰러뜨리면 그 자리에서 사슬이 터져 둘레에 250% 피해']]){
  const w=refGear('weapon',80);
  ITEMS[id]={name,type:'equip',slot:'weapon',who,icon:who==='seon'?'hook':'chain',color:CLR_COL,stats:Object.assign(scaleStats(w.stats,1.1),{sklv:1,amp:8,critx:4}),
    price:Math.round((w.price||10000)*8),reqLv:50,myth:key,mythic:true,exclusive:true,questItem:false,
    desc:'【신화 능력】 '+ab+' · 「돌아가는 장부」를 끝낸 사람에게만 주어지는 무기. 강화 +30 · 주문서 30장'};}

/* 칭호 */
const CLR_TITLE='장부를 덮은 사람';
TITLE_FX[CLR_TITLE]='주는 피해 +3% · 경험치 +3%';
{const _calc=calc;calc=function(ch){const st=_calc(ch);if(st&&S.title===CLR_TITLE){st.amp=(st.amp||0)+3;}return st;};}
{const _gx=gainXP;gainXP=function(n,wx,wy){if(n>0&&S.title===CLR_TITLE)n=Math.round(n*1.03);return _gx(n,wx,wy);};}

function clearReward(){if(S.clrGiven||!chDone('p3c12'))return;S.clrGiven=1;
  for(const id of ['clr_hook','clr_chain'])addItem(id,1);giveTitle(CLR_TITLE);if(!S.title)S.title=CLR_TITLE;for(const id in C)calc(C[id]);
  toast('【신화】 장부를 덮은 손 · 칭호 「'+CLR_TITLE+'」',4);logMsg('이야기를 끝낸 보상 · 장부를 덮은 손(갈고리·사슬) · 칭호 「'+CLR_TITLE+'」','#d8a8ff');save();}
XKEYS.push('clrGiven');
{const _fc=finishChapter;finishChapter=function(ch){const r=_fc(ch);try{if(ch&&ch.id==='p3c12')clearReward();}catch(e){}return r;};}
{const _cg=continueGame;continueGame=function(){_cg();try{clearReward();}catch(e){}};}

/* 엔딩 전용 보상 그림 — 기존 신화 테두리와 툴팁은 그대로 적용된다. */
const CLR_ART={};for(const [id,file] of [['clr_hook','story-clear-hook-v1.png'],['clr_chain','story-clear-chain-v1.png'],['title','story-clear-title-v1.png']]){
  const img=new Image();img.onload=()=>{};img.onerror=()=>GameArt.errors.push(file);img.src='./assets/'+file+'?v=1';CLR_ART[id]=img;
}
const _icon_clear=icon,CLR_ICON_CACHE={};icon=function(id){const k=iid(id),img=CLR_ART[k];if(!img)return _icon_clear(id);
  if(!img.complete||!img.naturalWidth)return _icon_clear(id);if(CLR_ICON_CACHE[k])return CLR_ICON_CACHE[k];
  const c=mkC(64,64),ctx=c.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.drawImage(img,0,0,64,64);return CLR_ICON_CACHE[k]=c;};
function clearTitleImage(){const img=CLR_ART.title;return img.complete&&img.naturalWidth?img:null;}
