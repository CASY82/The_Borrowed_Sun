/* ===== 버프 (2026-12-11 사용자 요청) — 1탄·2탄 공용 =====
   1) 버프 기술 지속시간을 늘린다: 만렙에 2~3분, 레벨마다 뚜렷하게 길어진다. 받는 피해를 크게 깎는 각성 오라(재사용 30~45초)는 재사용보다 짧게 둔다.
   2) 버프 물약 6종: 힘(공격력) · 단단함(방어력 + 받는 피해 감소) · 생명(최대 HP). 잡화점·포션 상인 판매, 보스·정예 드랍. 그림 assets/buff-potions-v1.png (tools/gen-buff-potions.py)
   3) 스킬 단축창 위 버프 줄: 지금 걸린 버프 기술·물약·소환체를 아이콘과 남은 시간으로 보여 준다. 2탄 버프는 BUFF_BAR_EXTRA 로 더한다. */
const fmtDur=s=>{s=Math.max(0,Math.round(s));if(s<60)return s+'초';const m=Math.floor(s/60),r=s%60;return m+'분'+(r?' '+r+'초':'');};
const fmtClock=s=>{s=Math.max(0,Math.ceil(s));return s>=60?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):s+'s';};
/* ---------- 1) 버프 기술 지속시간 (l = 스킬 레벨) ---------- */
const BUFF_DUR={
  ward:l=>30+l*15,      /* 등불 방패 10초 → 45초~3분(10레벨) */
  beacon:l=>30+l*15,    /* 등대의 가호 8초 → 45초~3분 (시너지는 그대로 곱함) */
  guard:l=>30+l*15,     /* 장부 방패 10초 → 45초~3분 */
  watch:l=>60+l*6,      /* 긴 밤의 파수 15초 → 66초~3분(20레벨) */
  joint:l=>60+l*6,      /* 연대 장부 15초 → 66초~3분 */
  settle:l=>5+l*1.5,    /* 청산(갚은 뒤 피해+) 5초 → 6.5~20초 */
  summonGuard:l=>30+l*4.5 /* 소환체 지키기 6~10초 → 34.5초~2분 */
};
const BUFF_SKILL={ward:'ward',beacon:'beacon',guard:'guard',watch:'s2_watch',joint:'b2_joint'};
const AURA_PLUS=l=>l;   /* 각성 오라(받는 피해 −20~50%): 원래 6~10초 + 레벨당 1초 (재사용 30~45초보다 짧게) */
if(typeof SUM_T!=='undefined'){SUM_T.call=l=>30+l*7.5;SUM_T.ult=l=>40+l*7;SUM_T.guard=BUFF_DUR.summonGuard;}/* 소환 24~54초 → 37.5초~3분, 강화 소환 → 47초~3분 */
const DUR_ORIG={ward:10,beacon:8,guard:10,watch:15,joint:15};
for(const who of ['seon','bran'])for(const s of (SKILLS[who]||[])){
  const k=Object.keys(BUFF_SKILL).find(k=>BUFF_SKILL[k]===s.id);
  if(k&&s.desc){const d0=s.desc;s.desc=l=>d0(l).replace(new RegExp('^'+DUR_ORIG[k]+'초'),fmtDur(BUFF_DUR[k](l)));}
  if(s.id==='settle'){const d0=s.desc;s.desc=l=>d0(l).replace('5초',fmtDur(BUFF_DUR.settle(l)));}
  if(typeof AWP!=='undefined'&&AWP[s.id]&&AWP[s.id].f==='aura'){const d=AWP[s.id],d0=s.desc;s.desc=l=>d0(l).replace(new RegExp('^'+d.dur+'초'),fmtDur(d.dur+AURA_PLUS(l)));}}
{const _us=useSkill;useSkill=function(slot){const ch=A(),sid=ch&&ch.keys[slot],before={};for(const id in C)before[id]=Object.assign({},C[id].buf);
  const r=_us.apply(this,arguments);if(!ch||!sid)return r;const s=skDef(ch,sid),l=rank(ch,sid)+((ch.st&&ch.st.sklv)||0);if(!s)return r;
  for(const id in C){const b=C[id].buf;for(const k in BUFF_DUR){if(!b[k]||b[k]===before[id][k]||typeof b[k]!=='object')continue;
    const kl=k==='summonGuard'||k==='settle'?l:(BUFF_SKILL[k]===sid?l:rank(ch,BUFF_SKILL[k]||sid));let t=BUFF_DUR[k](kl);if(k==='beacon')t*=synergyScale(ch,s);b[k].t=t;b[k].sid=sid;}
    if(b.awAura&&b.awAura!==before[id].awAura&&!b.awAura.ext){b.awAura.t+=AURA_PLUS(l);b.awAura.ext=1;b.awAura.sid=sid;}}
  return r;};}
/* 청산은 R 갚기에서 걸린다 */
{const _us2=updatePlayer;updatePlayer=function(dt){const ch=A(),had=ch&&ch.buf&&ch.buf.settle;const r=_us2.apply(this,arguments);const b=ch&&ch.buf&&ch.buf.settle;if(b&&b!==had&&!b.ext){b.t=BUFF_DUR.settle(rank(ch,'settle'));b.ext=1;b.sid='settle';}return r;};}
/* ---------- 2) 버프 물약 ---------- */
const BUFF_POTS={/* id: [이름, 종류, 크기, 지속(초), 가격, 설명] */
  pb_atk1:['힘의 물약','atk',20,180,1800,'3분 동안 공격력 +20%'],pb_atk2:['큰 힘의 물약','atk',35,300,7000,'5분 동안 공격력 +35%'],
  pb_def1:['단단함의 물약','def',30,180,1500,'3분 동안 방어력 +30% · 받는 피해 -10%'],pb_def2:['큰 단단함의 물약','def',50,300,6000,'5분 동안 방어력 +50% · 받는 피해 -18%'],
  pb_hp1:['생명의 물약','hp',25,180,1500,'3분 동안 최대 HP +25%'],pb_hp2:['큰 생명의 물약','hp',50,300,6000,'5분 동안 최대 HP +50%']};
const BUFF_POT_IDS=Object.keys(BUFF_POTS),PB_DR={pb_def1:10,pb_def2:18},PB_KIND={atk:'공격력',def:'방어력',hp:'최대 HP'};
for(const [id,[name,k,pct,dur,price,desc]] of Object.entries(BUFF_POTS))
  ITEMS[id]={name,type:'use',icon:'potion',color:k==='atk'?['#ffd0c0','#ff5a3a','#8a1a10']:k==='def'?['#e0f0ff','#4a8aff','#10307a']:['#e0ffe0','#3ad06a','#0a5a2a'],buff:{k,pct,dur},price,sell:Math.round(price/4),desc:desc+' · 같은 종류는 더 센 것으로 바뀌고 시간이 새로 찬다'};
{const im=new Image(),cache={},fb={};im.onload=()=>{for(const k in cache)delete cache[k];};im.onerror=()=>{if(typeof GameArt!=='undefined'&&GameArt.errors)GameArt.errors.push('buff-potions-v1.png');};im.src='./assets/buff-potions-v1.png';const _ic=icon;
  if(typeof GameArt!=='undefined'&&GameArt.itemIcons){const G=GameArt.itemIcons,sh=G.files.length;G.files.push('buff-potions-v1.png');BUFF_POT_IDS.forEach((id,n)=>G.entries[id]={sheet:sh,cell:100+n});}
  icon=function(id){const key=typeof iid==='function'?iid(id):id,n=BUFF_POT_IDS.indexOf(key);if(n<0)return _ic(id);
    if(!im.naturalWidth){if(fb[key])return fb[key];const c=mkC(16,16),x=c.getContext('2d'),col=ITEMS[key].color;x.fillStyle=col[2];x.fillRect(6,1,4,4);x.fillStyle=col[1];x.fillRect(3,5,10,10);x.fillStyle=col[0];x.fillRect(5,7,3,3);return fb[key]=c;}
    if(cache[key])return cache[key];
    const c=mkC(64,64),x=c.getContext('2d'),sw=im.naturalWidth/3,sh=im.naturalHeight/2;x.imageSmoothingEnabled=true;x.drawImage(im,n%3*sw,Math.floor(n/3)*sh,sw,sh,0,0,64,64);return cache[key]=c;};}
function pbufOn(k){const b=S.pbuf&&S.pbuf[k];return b&&b.t>0?b:null;}
function pbRecalc(){for(const id in C)if(C[id]&&C[id].base)calc(C[id]);}
{const _calc=calc;calc=function(ch){const st=_calc.apply(this,arguments);if(!st||!S||!S.pbuf)return st;
  const a=pbufOn('atk');if(a){st.min=Math.round(st.min*(1+a.pct/100));st.max=Math.max(st.min+1,Math.round(st.max*(1+a.pct/100)));}
  const d=pbufOn('def');if(d)st.def=Math.round(st.def*(1+d.pct/100)+S.lv*d.pct/50);
  const h=pbufOn('hp');if(h){st.hpMax=Math.round(st.hpMax*(1+h.pct/100));st._pbHp=st.hpMax;}
  return st;};}
{const _up=usePotion;usePotion=function(id){const it=ITEMS[id];if(!it||!it.buff)return _up.apply(this,arguments);const n=S.inv.use[id]||0;if(!n){toast(it.name+'이 없다');return;}
  const {k,pct,dur}=it.buff;S.pbuf=S.pbuf||{};const cur=pbufOn(k);if(cur&&cur.pct>pct){toast('더 센 '+PB_KIND[k]+' 물약이 아직 걸려 있다',1.6);return;}
  const ch=A(),hpR=ch.st.hpMax?ch.hp/ch.st.hpMax:1;S.pbuf[k]={id,pct,t:dur,T:dur,dr:PB_DR[id]||0};S.inv.use[id]=n-1;if(S.inv.use[id]<=0)delete S.inv.use[id];pbRecalc();
  if(k==='hp')for(const cid in C){const c=C[cid];if(c&&c.st)c.hp=Math.min(c.st.hpMax,Math.round(c.hp+c.st.hpMax*pct/100*0.5));}
  floats.push({x:P.x+5,y:P.y-10,t:PB_KIND[k]+' +'+pct+'% · '+fmtDur(dur),life:1.2,col:k==='atk'?'#ffb0a0':k==='def'?'#b8d8ff':'#b8f0b8'});burst(P.x+P.w/2,P.y+P.h/2,k==='atk'?'#ff8a6a':k==='def'?'#8ab8ff':'#8af0a0',16,60);};}
{const _hp=hurtPlayer;hurtPlayer=function(dmg,x,unavoidable,inner){const d=pbufOn('def');if(d&&d.dr&&!(typeof G2_HIT!=='undefined'&&G2_HIT))dmg*=1-d.dr/100;return _hp.call(this,dmg,x,unavoidable,inner);};}
{const _st=step;step=function(dt){const r=_st.apply(this,arguments);if(S&&S.pbuf&&S.state==='play'){let ch=false;for(const k in S.pbuf){const b=S.pbuf[k];b.t-=dt;if(b.t<=0){delete S.pbuf[k];ch=true;toast(PB_KIND[k]+' 물약 효과가 끝났다',1.6);}}if(ch)pbRecalc();}return r;};}
/* 상점: 물약을 파는 가게(hp 물약이 있는 목록)에 버프 물약을 더한다 · Lv20부터 작은 것, Lv60부터 큰 것 */
function pbShopAdd(list){if(!Array.isArray(list)||!list.some(id=>/^hp\d$/.test(id))||list.some(id=>BUFF_POTS[id]))return list;
  const add=S.lv>=20?['pb_atk1','pb_def1','pb_hp1']:[];if(S.lv>=60)add.push('pb_atk2','pb_def2','pb_hp2');return add.length?list.concat(add):list;}
{const _st=step;step=function(dt){if(S&&S.win==='shop'&&S.shopList&&S.shopList!==S._pbList){S.shopList=pbShopAdd(S.shopList);S._pbList=S.shopList;}return _st.apply(this,arguments);};}
/* 드랍: 보스·사냥터 주인 25%, 정예 8%, 일반 0.3% · Lv60 미만은 작은 것만 */
{const _dl=dropLoot;dropLoot=function(e){const r=_dl.apply(this,arguments);if(!e||e.noReward||e.temp||e.d&&e.d.noReward)return r;
  const big=e.boss||e.fboss||e.gb||e.g2boss||e.rboss,p=big?0.25:(e.elite||(e.d&&(e.d.elite||/_e$/.test(e.d.id||''))))?0.08:0.003;
  if(Math.random()<p){const k=['atk','def','hp'][Math.floor(Math.random()*3)],tier=(e.d.lv||1)>=60&&(big||Math.random()<0.3)?2:1;
    drops.push({id:'pb_'+k+tier,amt:1,x:e.x+e.w/2-4,y:e.y,vx:rnd(-50,50),vy:-170-Math.random()*60,life:60,t:0,onGround:false,w:10,h:10,pick:0.4});}return r;};}
/* ---------- 3) 버프 줄 (스킬 단축창 위) ---------- */
const BUFF_BAR_EXTRA=[];
const BUFF_NAME={ward:'등불 방패',beacon:'등대의 가호',guard:'장부 방패',watch:'긴 밤의 파수',joint:'연대 장부',again:'또 와',forgive:'장부 탕감',settle:'청산',summonGuard:'소환체 지키기',awAura:'오라',tagFirst:'교대'};
function buffList(){const ch=A(),out=[];if(!ch)return out;S._bufT=S._bufT||{};
  for(const k in ch.buf){const b=ch.buf[k];if(!b||typeof b!=='object'||!(b.t>0))continue;const sid=b.sid||BUFF_SKILL[k]||(k==='again'?'s3_again':k==='forgive'?'b2_forgive':/^pulse_/.test(k)?k.slice(6):skDef(ch,k)?k:null),s=sid&&(skDef(ch,sid)||Object.keys(SKILLS).map(w=>SKILLS[w].find(x=>x.id===sid)).find(Boolean));
    const key=ch.id+':'+k;if(!S._bufT[key]||b.t>S._bufT[key].t+0.5||S._bufT[key].o!==b)S._bufT[key]={T:b.t,o:b};S._bufT[key].t=b.t;
    out.push({k,name:(s&&s.name)||BUFF_NAME[k]||k,t:b.t,T:S._bufT[key].T,s});}
  if(typeof SUMMON!=='undefined'){const mine=SUMMON.filter(c=>c.who===ch.id&&c.map===M.id&&c.t>0);if(mine.length){const t=Math.min(...mine.map(c=>c.t)),T=Math.max(t,...mine.map(c=>c.strong?SUM_T.ult(c.level||1):SUM_T.call(c.level||1)));
    const sid=Object.keys(typeof SUMMON_SKILLS!=='undefined'?SUMMON_SKILLS:{}).find(id=>SUMMON_SKILLS[id].who===ch.id&&SUMMON_SKILLS[id].kind===0&&rank(ch,id));out.push({k:'summon',name:(ch.id==='bran'?'독수리':'정령')+' '+mine.length+'마리',t,T,s:sid&&skDef(ch,sid)});}}
  for(const k in (S.pbuf||{})){const b=S.pbuf[k];if(b.t>0)out.push({k:'pb_'+k,name:ITEMS[b.id].name+' · '+PB_KIND[k]+' +'+b.pct+'%'+(b.dr?' · 받는 피해 -'+b.dr+'%':''),t:b.t,T:b.T,item:b.id});}
  for(const f of BUFF_BAR_EXTRA){try{for(const o of f()||[])if(o&&o.t>0)out.push(o);}catch(err){}}
  return out;}
function drawBuffBar(){if(S.state==='title')return;const L=buffList();if(!L.length)return;const sz=26,y=490-sz-8;let x=368;
  for(const o of L){if(x+sz>780)break;rr(x-1,y-1,sz+2,sz+2,5,'rgba(10,14,24,0.85)',o.item?'#8ab0ff':'#ffd27a');
    if(o.item)drawIcon(o.item,x+2,y+2,(sz-4)/16);else if(o.s){u.imageSmoothingEnabled=false;u.drawImage(skIcon(o.s),x+1,y+1,sz-2,sz-2);}else if(o.draw)o.draw(x,y,sz);else txt(o.name.slice(0,2),x+sz/2,y+sz/2+4,10,'#fff2c8','center','800');
    const f=o.T>0?Math.max(0,Math.min(1,1-o.t/o.T)):0;if(f>0){u.fillStyle='rgba(0,0,0,0.45)';u.fillRect(x,y,sz,sz*f);}
    if(o.t<10&&Math.floor(S.time*4)%2===0){u.fillStyle='rgba(255,255,255,0.18)';u.fillRect(x,y,sz,sz);}
    otxt(fmtClock(o.t),x+sz/2,y+sz+7,9,o.t<10?'#ffb0a0':'#ffffff','#000','center','800');
    hit(x,y,sz,sz+8,null,[o.name,'남은 시간 '+fmtDur(o.t)]);x+=sz+6;}}
{const _db=drawBottom;drawBottom=function(){_db.apply(this,arguments);try{drawBuffBar();}catch(err){}};}
