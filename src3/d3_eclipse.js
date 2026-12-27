// 꺼지지 않은 해 · 전용 보상. 기존 고유 번호와 별도 보관.
const SUN_MATS=['꺼진 해의 파편','식어버린 심장','악몽의 잔재','뒤틀린 새벽'];
const SUN_CHARMS=['검은 태양의 조각','새벽의 심장','빌린 빛의 잔재'];
const SUN_TABS=['atk','def','pas'];
const sunState=()=>S.sun||(S.sun={parts:[0,0,0,0],stones:0,wins:0,prizes:[]});
MODT.sunXp='경험치 +{v}%';
function rollCharm(b,il){
 const it=mkBase(b,0,CL(il,1,70)),i=+b.slice(-1)-1;
 it.q=R()<.12?'rare':'magic';
 it.n=['작은 참','큰 참','거대 참'][i];
 const pools=[
  {resF:11,resC:11,resA:11,life:20,ms:3,crit:2,mf:7},
  {fireP:9,ashP:9,coldP:9,str:9,dex:9,ias:6,fcr:6,life:30},
  {life:45,resAll:10,mana:45,critD:16,ar:100,vit:12}
 ];
 const pool=pools[i],keys=Object.keys(pool);
 if(i===2&&it.il>=30&&R()<.25){
  it.school=R.pick(CLS);it.branch=R.pick(SUN_TABS);it.plus=1;
  it.n=CLASS[it.school].n+' '+TABS[it.branch]+' 거대 참';
 }
 const count=it.q==='rare'?3:R.int(1,2);
 it.af=[];
 for(let j=it.plus||0;j<count;j++){
  const k=keys.splice(R.int(0,keys.length-1),1)[0];
  it.af.push([k,Math.max(1,Math.round(pool[k]*Math.min(1,it.il/65)*R.range(.45,1)))]);
 }
 return fin(it);
}
function sunCharm(i){
 const it=mkBase('charm'+(i+1),0,70);
 const mods=[{all:[10,20],resAll:[10,20]},{lifeP:[10,20],sunXp:[5,10]},{allP:[10,25],critD:[20,40],mf:[20,50]}];
 return fin(Object.assign(it,{q:'unique',sunCharm:i,n:SUN_CHARMS[i],school:R.pick(CLS),plus:R.int(1,3),af:Object.entries(rollMods(mods[i])),rq:70}));
}
function activeCharms(){
 const used=new Set();
 return S.bag.filter(e=>BASE[e.it.b]?.sl==='charm'&&e.y>=Math.min(CHARM_ROW,BAGH-BASE[e.it.b].h)&&S.lv>=e.it.rq)
 .sort((a,b)=>a.x-b.x||a.y-b.y).filter(({it})=>{
  if(it.sunCharm==null)return true;
  if(used.has(it.sunCharm))return false;
  used.add(it.sunCharm);return true;
 });
}
function charmText(it){
 let s=it.b==='charm3'?'맨 아래 칸까지 닿게 배치':'가방 아래 두 줄에 배치';
 if(it.school)s+='<br><b class="'+(it.school===S.cls?'u':'no')+'">'+CLASS[it.school].n+' '+(TABS[it.branch]||'전체')+' 스킬 +'+it.plus+(it.school===S.cls?'':' · 다른 직업')+'</b>';
 if(it.sunCharm!=null)s+='<br>같은 이름은 왼쪽부터 하나만 적용 · 재조합 불가';
 if(S.bag.some(e=>e.it===it))s+='<br>'+(activeCharms().some(e=>e.it===it)?'효과 적용 중':'효과 미적용');
 return '<p class="s">'+s+'</p>';
}
// 이름, 바탕, 기술, 추가 동작, 옵션
const SUN_GEAR=[
 ['한낮의 흉터','sword','w_double','burn',{ias:19,crit:5}],
 ['빛살 시위','bow','a_multi','ice',{ias:18,pierce:4}],
 ['개기일식','staff','m_ice','blast',{fcr:22,coldP:23}],
 ['금관의 맹세','head','w_gale','ice',{life:120,crit:4}],
 ['왕의 잿옷','body','m_ring','burn',{lifeP:12,resAll:21}],
 ['노을 발자국','boots','a_fire','blast',{ms:19,fireP:15}],
 ['그을린 손금','gloves','w_smash','blast',{ias:17,critD:25}],
 ['두 번째 낮','ring','m_lance','echo',{mana:60,fcr:10}],
 ['저문 달','amulet','a_aim','echo',{crit:5,critD:24}],
 ['태양 추','hammer','w_quake','burn',{stunC:8,wpSkP:20}],
 ['밤의 문지기','shield','w_spin','ice',{block:15,resAll:16}],
 ['해를 담는 그릇','pot','m_nova','echo',{coldP:18,manaP:15}]
];
const SUN_FX={ice:'주변 적을 2초간 냉각',burn:'3초간 화상',blast:'주변에 불 폭발',echo:'추가 재 피해'};
const sunStart=UQ.length;
SUN_GEAR.forEach(([n,b,id,fx,mods],i)=>{
 const base=BASE[b],j=base.n.length<9;
 UQ.push([n,b,j?0:6,70,{...mods,...(base.sl==='weapon'?{wpnP:[138,175]}:j?{life:[65,110]}:{defL:[70,125]}),['sk:'+id]:2},
 {['sun'+i]:1},SK[id].n+' 적중 시 '+SUN_FX[fx]+' (0.8초마다)','봉인된 해가 남긴 잔광.',true]);
});
function sunHit(c,m,d){
 if(!d||G.hero.sunNext>G.t)return;
 const i=SUN_GEAR.findIndex((a,j)=>a[2]===c.id&&P.F['sun'+j]);
 if(i<0)return;
 G.hero.sunNext=G.t+.8;
 const fx=SUN_GEAR[i][3];
 if(fx==='burn'){if(!m.dead)burn(m,d*.12,3);}
 else if(fx==='echo'){if(!m.dead)hurtMob(m,d*.4,'ash',{src:'h'});}
 else{
  ring(m.x,m.y,3,fx==='ice'?'#9deaff':'#ff9955');
  for(const q of nearMobs(m.x,m.y,3))if(!q.dead){
   if(fx==='ice')chill(q,2);else hurtMob(q,d*.28,'fire',{src:'h'});
  }
 }
}
