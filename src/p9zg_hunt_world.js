/* ===== 사냥 세계: 허브 마을 5곳 · 10레벨 구간 사냥터 22곳 · 던전 5곳(각 10층) · 사냥 축제장 5곳 · 지도 =====
   2부 1장을 시작할 때 「이야기를 따라간다 / 사냥 모드」를 고른다. 어느 쪽이든 사냥꾼 나루는 열린다.
   구간마다: 몬스터 3종(+짙은) · 필드 보스 · 전용 퀘스트 3개(첫 사냥 → 재료 → 우두머리) + 일일 · 재료.
   허브마다: 상점(강화 포함) · 안내인 · 던전지기 · 축제지기 · 의뢰판(던전 주간 · 축제 입장권) · 마을 이동진. */
const HUNT_HUBS=[
 {i:0,id:'hub1',name:'사냥꾼 나루 · 모닥불 야영지',lv:[30,79],base:'ern',sky:['#3a2418','#1a120c'],accent:'#ffb060'},
 {i:1,id:'hub2',name:'등짐꾼 고개 · 바람막이 주막',lv:[80,129],base:'kron_old',sky:['#2a3040','#141822'],accent:'#c8d8ff'},
 {i:2,id:'hub3',name:'별지기 망루 · 구름 위 쉼터',lv:[130,179],base:'skychain',sky:['#1a2448','#0a1026'],accent:'#fff0a0'},
 {i:3,id:'hub4',name:'깊은 등불 회랑 · 서고 야영지',lv:[180,229],base:'eclhall',sky:['#2a1a2a','#120a14'],accent:'#ffc8f0'},
 {i:4,id:'hub5',name:'마지막 모닥불 · 장부 끝 야영지',lv:[230,250],base:'origin',sky:['#2a2010','#0e0a04'],accent:'#ffe08a'}];
/* [시작 레벨, 이름, 바탕 테마, 맵 틀, 하늘, 몬스터 3종 [이름, 모습], 보스 이름, 재료 이름] */
const HUNT_BANDS=[
 [30,'갈대 늪지','deadmoss','A',['#2a3a20','#10180c'],[['늪 갈대 녹틸','mossb'],['늪 빛나방','moth'],['젖은 털 들개','dog']],'늪을 삼킨 갈대왕','늪 갈대 줄기'],
 [40,'부서진 등대 해안','northsea','C',['#203040','#0c1420'],[['등대 조각 게','crab'],['소금 바람 박쥐','saltbat'],['깨진 렌즈 녹틸','salt']],'꺼진 렌즈를 진 게','깨진 렌즈 조각'],
 [50,'눈발 고원','eira_ice','A',['#c8d8e8','#6a7a8a'],[['눈덩이 녹틸','icen'],['고원 서리 박쥐','frostbat'],['눈발 들개','sdog']],'고원의 흰 들개왕','고원 눈송이'],
 [60,'잿불 채석장','underfire','B',['#3a1a10','#1a0a06'],[['채석장 불티','emberpg'],['그을린 돌 녹틸','burnt'],['열기 박쥐','tbat']],'달군 돌산 녹틸','달군 돌가루'],
 [70,'버섯 동굴','soltar_dark','A',['#1a2a2a','#081010'],[['빛버섯 녹틸','mushn'],['동굴 박쥐','bat'],['포자 녹틸','cyan']],'동굴을 덮은 큰 버섯','빛버섯 갓'],
 [80,'안개 협곡','kron_old','C',['#5a6070','#2a2e38'],[['안개 구름 녹틸','cloudn'],['협곡 종이 박쥐','pbat'],['안개 들개','kdog']],'협곡을 가린 안개덩이','짙은 안개 방울'],
 [90,'녹슨 톱니 공장','semtl','B',['#3a2a1a','#1a120a'],[['녹슨 톱니 녹틸','cogn'],['끊긴 고리 녹틸','linkn'],['기름 박쥐','bat']],'멈춘 큰 톱니','녹슨 톱니'],
 [100,'잉크 습지','canalfire','A',['#101830','#060a18'],[['습지 먹물','ink'],['기는 먹','inkcrawl'],['젖은 종이 나비','paperw']],'습지 바닥의 먹구름','진한 먹물 방울'],
 [110,'산호 해구','deepsea','C',['#0a2a3a','#04101a'],[['산호 집게','crab'],['해구 빛나방','moth'],['산호 녹틸','cyan']],'해구의 산호 거북','붉은 산호 가지'],
 [120,'재의 들판','ashisle','A',['#3a3030','#181212'],[['잿더미 녹틸','burnt'],['재 불티','emberpg'],['재빛 들개','ldog']],'재를 두른 들개왕','식은 재 덩이'],
 [130,'구름 다리','skychain','B',['#3a4a7a','#1a2040'],[['구름 녹틸','cloudn'],['구름 나방','moth'],['사슬 고리 녹틸','linkn']],'다리를 끊은 구름 사슬','구름 실타래'],
 [140,'별가루 사막','firstisle','C',['#4a3a20','#1a1408'],[['별가루 녹틸','salt'],['모래 박쥐','tbat'],['사막 들개','rdog']],'별을 삼킨 모래 들개','별가루 한 줌'],
 [150,'얼음 거울 호수','innersea','A',['#4a6a8a','#1a2a3a'],[['거울 도깨비불','icewisp'],['호수 얼음 녹틸','icen'],['거울 서리족','frostkin']],'호수에 비친 얼음 왕','거울 얼음 조각'],
 [160,'뼈 고래 묘지','northsea','C',['#2a2a30','#0e0e12'],[['갈비뼈 바람','ribwind'],['묘지 박쥐','bat'],['뼈 소금 녹틸','salt']],'잠든 뼈 고래','고래뼈 조각'],
 [170,'그림자 시장','nox','A',['#20102a','#0a0410'],[['그림자 상인 녹틸','shadow'],['번진 그늘 먹','shadeink'],['가면 박쥐','pbat']],'값을 매기는 그림자','그림자 동전'],
 [180,'끝없는 서고','eclhall','B',['#2a2018','#0e0a06'],[['셈 박쥐','tallyw'],['낱장 나비','paperw'],['서고 먹','ink']],'끝없는 서고의 사서','찢긴 책장'],
 [190,'시간 정원','tiel','A',['#2a3a2a','#0e140e'],[['빈 시계 그늘','hollowl'],['정원 빛나방','moth'],['태엽 녹틸','cogn']],'정원을 멈춘 시계지기','멈춘 시곗바늘'],
 [200,'공허 산호초','void','C',['#100a20','#04020a'],[['겹빚 산호','gyeopv'],['겹빚 부스러기','gyeopbit'],['공허 녹틸','cyan']],'공허를 쥔 산호초','공허 산호'],
 [210,'첫 빛의 폐허','origin','A',['#3a2a10','#140e04'],[['폐허 녹틸','norm'],['붉은 첫 녹틸','red'],['폐허 그림자','shadow']],'첫 빛을 지키던 거인','첫 빛의 돌'],
 [220,'해가 멈춘 사막','kanon_open','C',['#5a4020','#2a1a08'],[['멈춘 볕 들개','rdog'],['볕 먹는 녹틸','salt'],['열풍 불티','emberpg']],'해를 붙잡은 들개왕','멈춘 햇빛'],
 [230,'마지막 등불 길','eclyard','B',['#2a2010','#0a0804'],[['등불 사슬 녹틸','linkn'],['길 잃은 그림자','shadow'],['등불 박쥐','tbat']],'마지막 등불의 문지기','마지막 심지'],
 [240,'돌아오는 장부','cradle','A',['#1a1a2a','#06060e'],[['장부 셈 박쥐','tallyw'],['겹빚 덩이','gyeopv'],['마지막 줄 먹','ink']],'장부를 덮는 자','마지막 장부 쪽']];
const FLY_VK=new Set(['moth','saltbat','frostbat','emberpg','tbat','bat','cloudn','pbat','paperw','icewisp','ribwind','tallyw','hollowl']);
/* 사냥터 기존 몬스터 수치로 레벨별 체력·공격·경험치 보간 */
const HW_REF=FIELDS.flatMap(F=>F.mobs).sort((a,b)=>a.lv-b.lv),HW_BREF=FIELDS.filter(F=>F.boss).map(F=>F.boss).sort((a,b)=>a.lv-b.lv);
function hwInterp(ref,lv,k){let a=ref[0],b=ref[ref.length-1];for(let i=0;i<ref.length-1;i++)if(ref[i].lv<=lv&&ref[i+1].lv>=lv){a=ref[i];b=ref[i+1];break;}
  const va=Array.isArray(a[k])?a[k][0]:a[k],vb=Array.isArray(b[k])?b[k][0]:b[k];if(b.lv===a.lv)return va;const t=Math.max(-0.5,Math.min(1.5,(lv-a.lv)/(b.lv-a.lv)));return Math.round(va+(vb-va)*t);}
function hwGear(L){return [...LevelLoot.common].filter(id=>ITEMS[id]&&ITEMS[id].reqLv<=L&&ITEMS[id].reqLv>=L-12);}
const hubOf=L=>HUNT_HUBS[Math.min(4,Math.floor((L-30)/50))];
const HUNT_BOSS_MAP={},HUNT_BAND_BY={};
/* ---------- 메이플 아일랜드식 사냥 구역: 구간마다 맵 3장(입구 · 중턱 · 우두머리 터)이 좌우로 이어진다 ----------
   맵마다 지형 모양(style)이 다르다: meadow 언덕 들판 · tiers 계단 절벽 · islands 떠 있는 섬 · canyon 양쪽 절벽 골짜기 · grove 나무 위 발판 */
const HUNT_SUBS={30:['갈대 입구','물안개 늪','갈대왕의 둥지'],40:['난파선 모래톱','등대 아래 바위','꺼진 렌즈 동굴'],50:['눈 덮인 오솔길','바람 언덕','흰 들개 굴'],60:['채석장 입구','붉은 돌 계단','달군 돌산 정상'],
 70:['버섯 마을 터','빛버섯 숲','큰 버섯의 뿌리'],80:['안개 들머리','협곡 줄다리','안개덩이 웅덩이'],90:['공장 마당','톱니 통로','멈춘 기관실'],100:['습지 나루','먹물 갈대밭','먹구름 바닥'],
 110:['산호 얕은 물','해구 비탈','산호 거북 굴'],120:['재 날리는 길','식은 화산재 언덕','재의 왕좌'],130:['구름 계단','끊긴 다리','사슬 구름 둥지'],140:['모래 언덕','별 무덤','별 삼킨 구덩이'],
 150:['거울 호숫가','얼음 다리','거울 왕의 방'],160:['묘지 입구','갈비뼈 길','고래 머리뼈'],170:['어두운 골목','그림자 장터','값 매기는 방'],180:['첫 서가','끝없는 계단 서가','사서의 책상'],
 190:['정원 문','멈춘 분수','시계지기의 탑'],200:['공허 얕은 곳','겹빚 산호숲','산호초 심장'],210:['무너진 성문','첫 빛의 광장','거인의 잠자리'],220:['뜨거운 모래길','멈춘 오아시스','해를 붙든 언덕'],
 230:['등불 길 입구','마지막 등불 다리','문지기의 문'],240:['장부 표지','넘기는 쪽','마지막 줄']};
const HM_STYLES=['meadow','tiers','islands','canyon','grove'];
function hmGround(d,c){let best=d.ground;for(const [a,t,b] of d.hills)if(c>=a&&c<=b&&t<best)best=t;return best;}
function hmSurf(d,c,r){let best=d.ground;for(const [a,b,pr] of d.plats)if(c>=a&&c<=b&&pr>r&&pr<best)best=pr;for(const [a,t,b] of d.hills)if(c>=a&&c<=b&&t>r&&t<best)best=t;return best;}
function hmLayout(style,seed){const R=i=>fh(i,seed),d={style,plats:[],hills:[],climbs:[],slots:[]};
  const rope=(c,R0)=>d.climbs.push([c,R0,hmSurf(d,c,R0)-1,R(c+R0)<0.5?'|':'H']);
  if(style==='meadow'){Object.assign(d,{cols:110,rows:28,ground:25});d.hills.push([22,22,38],[64,21,84]);
    for(let i=0;i<5;i++){const st=6+i*21+Math.round(R(i)*4),len=12+Math.round(R(i+9)*5);d.plats.push([st,Math.min(d.cols-4,st+len),i%2?17:19]);}
    d.plats.push([40,60,13],[86,100,12]);}
  else if(style==='tiers'){Object.assign(d,{cols:80,rows:36,ground:33});for(let i=0;i<5;i++){const R0=28-i*5,left=i%2===0;d.plats.push(left?[4,44+Math.round(R(i)*6),R0]:[30-Math.round(R(i)*6),75,R0]);}d.hills.push([60,29,78]);}
  else if(style==='islands'){Object.assign(d,{cols:120,rows:30,ground:27});for(let i=0;i<11;i++){const st=8+i*10+Math.round(R(i)*3),R0=[22,18,14,18,22,16,12,16,20,15,11][i];d.plats.push([st,st+7+Math.round(R(i+4)*3),R0]);}}
  else if(style==='canyon'){Object.assign(d,{cols:100,rows:30,ground:27});d.hills.push([1,18,20],[80,17,98]);for(let i=0;i<4;i++){const st=26+i*13,R0=[23,19,15,21][i];d.plats.push([st,st+9,R0]);}d.plats.push([30,70,11]);}
  else{Object.assign(d,{cols:96,rows:32,ground:29});for(let i=0;i<6;i++){const cx=10+i*15;d.plats.push([cx-5,cx+5,24-(i%3)*4],[cx+2,cx+9,13+(i%2)*3]);}d.hills.push([40,26,54]);}
  /* 오르내릴 줄·사다리: 발판 가운데에서 아래 지면까지 */
  for(const [a,b,R0] of d.plats.slice()){const c=Math.round((a+b)/2)+(R(a)<0.5?-2:2);if(hmSurf(d,c,R0)-R0>=3)rope(c,R0);}
  for(const [a,t,b] of d.hills){const c=a>2?a-1:b+1;if(c>1&&c<d.cols-2)d.climbs.push([c,t,d.ground-1,'H']);}
  /* 몬스터 자리: 땅 위 · 언덕 위 · 발판 위 */
  for(let c=14;c<d.cols-6;c+=9){const t=hmSurf(d,c,-1);if(t===d.ground||d.hills.some(([a,tt,b])=>c>=a&&c<=b&&tt===t))d.slots.push([c,t-1,0]);}
  for(const [a,b,R0] of d.plats){const n=Math.max(1,Math.floor((b-a)/9));for(let k=0;k<n;k++)d.slots.push([Math.round(a+(b-a)*(k+1)/(n+1)),R0-1,1]);}
  d.top=d.plats.slice().sort((x,y)=>x[2]-y[2])[0];return d;}
FIELD_T.HM={bossAt:d=>d.bossSpot||[Math.floor(d.cols*0.6),(d.groundRow||20)]};
function huntMap(o){const L=hmLayout(o.style,o.seed),rope=(c,r)=>L.climbs.some(k=>Math.abs(k[0]-c)<2&&k[1]<=r+1&&k[2]>=r-1);
  /* 문은 줄·사다리와 겹치지 않는 칸에 세운다 */
  let rc=L.cols-3;while(rope(rc,hmGround(L,rc)-1))rc--;let uc=L.top?L.top[0]+1:0;while(L.top&&uc<L.top[1]&&rope(uc,L.top[2]-1))uc++;
  const d={id:o.id,name:o.name,theme:o.theme,cols:L.cols,rows:L.rows,ground:L.ground,plats:L.plats,climbs:L.climbs,
    solids:L.hills.map(([a,t,b])=>[a,t,b,L.ground]),spawns:[],props:[],bright:o.bright||0.55,start:{c:4,r:hmGround(L,4)-1},npcs:o.npcs||[],
    portals:[{c:2,r:hmGround(L,2)-1,to:o.left,label:o.leftLabel}].concat(o.right?[{c:rc,r:hmGround(L,rc)-1,to:o.right,label:o.rightLabel}]:[]).concat(o.up&&L.top?[{c:uc,r:L.top[2]-1,to:o.up,label:o.upLabel,hidden:o.upHidden}]:[])};
  L.slots.forEach(([c,r,lay],i)=>{const mb=o.mobs[i%o.mobs.length];d.spawns.push([c,r,mb]);});
  for(let c=10,i=0;c<L.cols-5;c+=11,i++)d.props.push([c,o.props[i%o.props.length]]);
  for(const n of d.npcs)n.r=hmGround(L,n.c)-1;
  const m=buildMap(d);Object.assign(m,{field:o.region,lvRange:o.lv,regen:5,eliteP:o.eliteP||0.03,region:o.region,ground:L.ground,groundRow:L.ground-1,bossSpot:[Math.floor(L.cols*0.62),hmGround(L,Math.floor(L.cols*0.62))-1],hmStyle:o.style});
  FIELD_BY[o.id]={no:o.region,name:o.name,type:'HM',entry:null,boss:o.boss||null};return m;}
/* ---------- 구간 사냥터 ---------- */
for(const [L,name,base,type,sky,mobs,bossName,matName] of HUNT_BANDS){const id='hb'+L,hub=hubOf(L),ramp=[sky[1],sky[0],'#f4ecd8'],mat='hm_'+L;
  ITEMS[mat]={name:matName,type:'etc',icon:'crystal',color:[ramp[2],lighten(sky[0],0.3),sky[1]],sell:Math.round(6*L),desc:name+'(Lv'+L+'~'+(L+9)+')에서 모은 재료 · 사냥 의뢰인이 찾는다'};
  const gear=hwGear(L+5),pot=L>=40?['hp3','mp3']:['hp2','mp2'];
  const mids=mobs.map(([nm,vk],j)=>{const lv=L+[1,4,8][j],mid=id+'_'+'abc'[j],r=[lighten(sky[1],-0.1),lighten(sky[0],0.25+j*0.08),'#fff4e0'];
    regMob(mid,{name:nm,lv,vk,fly:FLY_VK.has(vk),hp:hwInterp(HW_REF,lv,'hp'),atk:hwInterp(HW_REF,lv,'atk'),xp:hwInterp(HW_REF,lv,'xp'),ramp:r,
      drops:[[mat,0.4],[pot[0],0.06],[pot[1],0.06]].concat(gear.map(g=>[g,/^(hook|chain)/.test(g)?0.006:0.01])),edrops:[[mat,1],[mat,1],[pot[0],0.3]]});return mid;});
  const bid=id+'_boss',blv=L+10;RAMPS[bid]={base:mobs[0][1],ramp:[sky[1],lighten(sky[0],0.35),'#fff2c8']};
  defMob(bid,{name:bossName,lv:blv,hp:hwInterp(HW_BREF,blv,'hp'),atk:hwInterp(HW_BREF,blv,'atk'),xp:hwInterp(HW_BREF,blv,'xp'),coin:[blv*90,blv*140],vk:bid,s:2.4,bw:22,bh:15,spd:46,charge:260,summon:mids[0],
    drops:[[mat,1],[mat,1],[mat,1],['shard',1],['shard',0.6],['bond',0.15],['glow',0.4],[pot[0],1],[pot[1],1],['hunt_ticket',0.5]].concat(gear.slice(0,4).map(g=>[g,0.25]))});
  const nid='hq'+L;LOOK[nid]=LOOK.porter||LOOK.scribe;NPCNAME[nid]='사냥 의뢰인';
  const subs=HUNT_SUBS[L],bi=HUNT_BANDS.findIndex(b=>b[0]===L),styles=[HM_STYLES[bi%5],HM_STYLES[(bi+2)%5],HM_STYLES[(bi+4)%5]],next=HUNT_BANDS[bi+1],nextSameHub=next&&hubOf(next[0])===hub;
  const base0={theme:base,region:'hunt'+L,lv:[L,L+9],props:['lamp','rock','ruin','bone']},nm=k=>'Lv'+L+' · '+name+' · '+subs[k];
  const m=huntMap(Object.assign({},base0,{id,name:nm(0),style:styles[0],seed:L,mobs:[mids[0],mids[1],mids[0],mids[2]],left:hub.id,leftLabel:hub.name.split(' · ')[0]+'(으)로',right:id+'_2',rightLabel:subs[1]+' →',npcs:[{id:nid,c:6}]}));
  huntMap(Object.assign({},base0,{id:id+'_2',name:nm(1),style:styles[1],seed:L+1,mobs:[mids[1],mids[2],mids[0],mids[1]],left:id,leftLabel:'← '+subs[0],right:id+'_3',rightLabel:subs[2]+' →',eliteP:0.04,
    up:nextSameHub?'hb'+next[0]:null,upLabel:nextSameHub?KT.up+' Lv'+next[0]+' · '+next[1]:''}));
  huntMap(Object.assign({},base0,{id:id+'_3',name:nm(2),style:styles[2],seed:L+2,mobs:[mids[2],mids[1],mids[2],mids[0]],left:id+'_2',leftLabel:'← '+subs[1],eliteP:0.05,boss:{id:bid,name:bossName,re:900}}));
  m.hunt=L;{let wc=12,wr=0;for(;wc<30;wc++){wr=MAPS[id].grid.findIndex((row,r)=>r>0&&row[wc]==='#');if(wr>1&&MAPS[id].grid[wr-1][wc]==='.'&&!nearRope(MAPS[id],wc,wr-1)&&!MAPS[id].portals.some(p=>Math.abs(p.c-wc)<4)&&!MAPS[id].npcs.some(n=>Math.abs(n.c-wc)<4))break;}m.waypoint={c:wc,r:wr-1};}HUNT_BOSS_MAP[bid]=id+'_3';HUNT_BAND_BY[id]={L,name,mat,bid,bossName,hub:hub.id,subs};
  /* 전용 퀘스트: 첫 사냥 → 재료 → 우두머리, 그리고 일일 */
  const k=0.12+L/2000,sc=(p)=>{const l=SC_IDS.filter(x=>ITEMS[x].scroll.p===p);return l[(L/10)%l.length|0];};
  QUESTS[id+'_1']={kind:'side',name:name+' · 첫 사냥',npc:nid,preLv:L-3,blurb:'녹틸 100',steps:[{need:{type:'harvest',region:'hunt'+L,n:100},prog:name+'(세 구역 어디서든)에서 녹틸 100마리를 거두자'}],
    start:['여긴 '+name+'. 사냥꾼들이 몰려오기 전에 길을 터 둬야 해요.','녹틸 100마리만 거둬 주면 다음 일을 맡길게요.'],prog:'',done:['좋아요, 길이 트였네요.'],reward:{xp:{k},coin:L*60,items:[[sc(100),2],[pot[0],10]]}};
  QUESTS[id+'_2']={kind:'side',name:name+' · '+matName,npc:nid,pre:id+'_1',blurb:matName+' 30',steps:[{need:{type:'item',item:mat,n:30},prog:matName+' 30개를 모으자'}],
    start:[matName+'을(를) 30개 모아 줄래요? 야영지 장비를 손볼 거예요.'],prog:'',done:['이걸로 한동안 버티겠어요. 답례로 받아요.'],
    reward:{xp:{k:k*1.2},coin:L*80,items:[['whet',3]],fn:()=>{const g=hwGear(L+5).filter(x=>!/^(hook|chain)/.test(x));if(g.length)addItem(g[Math.floor(Math.random()*g.length)],1);}}};
  QUESTS[id+'_3']={kind:'side',name:'우두머리 · '+bossName,npc:nid,pre:id+'_2',blurb:bossName,steps:[{need:{type:'boss',mob:bid,n:1},prog:'「'+subs[2]+'」의 「'+bossName+'」을(를) 쓰러뜨리자'}],
    start:['요즘 녹틸이 몰리는 건 「'+bossName+'」 때문이에요.','맨 안쪽 「'+subs[2]+'」에 들어가면 나타나요. 쓰러뜨려 줘요.'],prog:'',done:['정말 해냈군요! '+name+'은(는) 이제 당신 사냥터예요.'],
    reward:{xp:{k:k*2.5},coin:L*200,items:[[sc(60),2],[sc(30),1],['bond',1],['glow',1],['hunt_ticket',2]]}};
  QUESTS[id+'_d']={kind:'daily',name:'오늘의 '+name,npc:nid,pre:id+'_3',repeat:'daily',dailyGroup:'hunt',dailyCap:5,blurb:'녹틸 200 · 짙은 것 1',
    steps:[{need:{type:'harvest',region:'hunt'+L,n:200},prog:name+'에서 녹틸 200마리'},{need:{type:'elite',region:'hunt'+L,n:1},prog:'「짙은」 녹틸 하나'}],
    start:['오늘도 '+name+'이(가) 시끄러워요. 200마리, 그리고 짙은 것 하나.'],prog:'',done:['오늘 몫 끝! 입장권 챙겨 가요.'],reward:{xp:{k:k*0.8},coin:L*100,items:[['hunt_ticket',1],['whet',1]]}};}
/* 사냥 축제장 입장권 */
ITEMS.hunt_ticket={name:'사냥 축제 입장권',type:'use',icon:'scroll',color:['#fff4d0','#ffb040','#7a3a08'],price:8000,sell:500,desc:'허브의 축제지기에게 내면 5분 동안 사냥 축제장에 들어간다'};
/* ---------- 허브 마을 ---------- */
for(const H of HUNT_HUBS){const bands=HUNT_BANDS.filter(b=>hubOf(b[0])===H),N=(id,c)=>({id,c,r:18});
  const ids={shop:H.id+'_shop',guide:H.id+'_guide',dun:H.id+'_dun',evt:H.id+'_evt',board:H.id+'_board'};
  [[ids.shop,'svend','상점 주인'],[ids.guide,'captain','사냥꾼 안내인'],[ids.dun,'warden','던전지기'],[ids.evt,'vend','축제지기'],[ids.board,'scribe','의뢰판 관리인']].forEach(([n,lk,nm])=>{LOOK[n]=LOOK[lk]||LOOK.scribe;NPCNAME[n]=nm;});
  const portals=[{c:2,r:18,to:'@story',label:'이야기로 돌아가기'}];bands.forEach((b,j)=>portals.push({c:28+j*10,r:18,to:'hb'+b[0],label:'Lv'+b[0]+' · '+b[1]}));
  if(H.i<4)portals.push({c:95,r:18,to:HUNT_HUBS[H.i+1].id,label:'다음 허브 · '+HUNT_HUBS[H.i+1].name.split(' · ')[0]});
  if(H.i>0)portals.push({c:89,r:18,to:HUNT_HUBS[H.i-1].id,label:'이전 허브 · Lv'+HUNT_HUBS[H.i-1].lv[0]+'~'});
  buildMap({id:H.id,name:H.name,cols:100,rows:22,theme:H.base,bright:0.9,safe:true,ground:19,props:[[8,'lamp'],[20,'stall'],[28,'lamp'],[64,'house'],[74,'stall'],[86,'lamp']],
    npcs:[N(ids.guide,7),N(ids.shop,16),N(ids.board,22),N(ids.dun,76),N(ids.evt,82)],portals,start:{c:5,r:18}});
  Object.assign(MAPS[H.id],{hub:H.i,waypoint:{c:11,r:18}});H.ids=ids;}
/* 이동진: 허브와 구간 사냥터를 목록에 더한다 */
for(const H of HUNT_HUBS)VILLAGE_IDS.push(H.id);for(const b of HUNT_BANDS)VILLAGE_IDS.push('hb'+b[0]);
/* 이야기로 돌아가기 · 허브 진입 */
function storyHome(){for(const ch of CHAPTERS){const st=chs(ch.id);if(!st.done&&ch.home&&MAPS[ch.home])return ch.home;}return 'town';}
/* 이야기와 사냥 세계를 언제든 왕복한다. 돌아올 때는 다음 진행 장의 시작 지도다. */
if(!codesFor('travelWorld').length&&!KEYMAP.KeyB)KEYMAP.KeyB='travelWorld';
function inHuntWorld(){return !!(M&&(/^(hub[1-5]|hb\d+(?:_[23])?|hd[1-5]_\d+|he[1-5])$/.test(M.id)));}
function travelWorldPrompt(){
  if(!S||!M||!['play','pause'].includes(S.state))return;
  if(S.bossActive||S.fadeTo){toast('전투나 이동이 끝난 뒤에 이용할 수 있다');return;}
  if(!inHuntWorld()&&!S.modeAsked&&!chDone('c12')){toast('사냥 세계는 2부부터 열린다');return;}
  const returning=inHuntWorld(),dest=returning?storyHome():'hub1',name=returning?(chOf(dest)?.short||'이야기')+' · '+MAPS[dest].name:'사냥꾼 나루';
  S.win=null;talk('','이동 안내',[returning?'현재 이야기로 돌아갈까요?':'사냥 세계로 이동할까요?',returning?'이동 위치: '+name+' (이어 할 자리)':'이동 위치: '+name+' · 이야기 진행은 저장됩니다.'],
    [{label:'이동하기',fn:()=>{if(returning)S.storyReturnStart=dest;else{S.visitedVillages=S.visitedVillages||{};S.visitedVillages.hub1=true;}goMap(dest);save();}},{label:'취소',fn:()=>{}}]);
}
const _loadMap_worldTravel=loadMap;loadMap=function(id,from){_loadMap_worldTravel(id,from);if(S.storyReturnStart!==id)return;delete S.storyReturnStart;
  const at=M.start||M.portals[0];P.x=at.c*TS+3;P.y=(at.r+1)*TS-P.h;P.vx=P.vy=0;P.climb=false;S.lastSafe={x:P.x,y:P.y};
  S.cam.x=M.cols*TS<W?(M.cols*TS-W)/2:clamp(P.x-W/2,0,M.cols*TS-W);S.cam.y=clamp(P.y-H*0.6,0,Math.max(0,M.rows*TS-H));};
const _step_worldTravel=step;step=function(dt){if(S.state==='play'&&pressed.travelWorld){travelWorldPrompt();return true;}return _step_worldTravel(dt);};
const _useThing_hw=useThing;useThing=function(it){if(it.k==='portal'&&it.p.to==='@story'){goMap(storyHome());return;}return _useThing_hw(it);};
/* ---------- 던전: 허브마다 10층, 10층 보스 ---------- */
const HUNT_DUN={};
for(const H of HUNT_HUBS){const bands=HUNT_BANDS.filter(b=>hubOf(b[0])===H),tw='hd'+(H.i+1),tid=f=>tw+'_'+f,dname=['잠긴 모닥불 굴','바람 우는 갱도','별이 떨어진 우물','봉인된 서고 지하','장부 맨 밑바닥'][H.i];
  for(let f=1;f<=10;f++){const b=bands[Math.min(bands.length-1,Math.floor((f-1)/2))],mobs=f===10?[]:Array.from({length:6+Math.floor(f/3)},(_,k)=>'hb'+b[0]+'_'+'abc'[(k+f)%3]);
    regFloor({id:tid(f),name:dname+' · '+f+'층',theme:['underfire','kron_old','void','eclhall','cradle'][H.i],region:'hd',tower:tw,floor:f,lv:H.lv,mobs,safe:f===10?false:false,hpMul:1.4+f*0.08,elite:f%3===0,timer:f===9?150:0,
      down:f===1?H.id:tid(f-1),downLabel:f===1?'허브로':'위층으로',up:f<10?tid(f+1):null,upLabel:'아래층 ('+(f+1)+'층)'});}
  const top=HUNT_HUBS[H.i].lv[1],bid=tw+'_boss',blv=Math.min(255,top+5),bb=bands[bands.length-1];RAMPS[bid]={base:'boss',ramp:['#0a0408',H.sky[0],'#fff2c8']};
  defMob(bid,{name:['모닥불 굴의 불곰 녹틸','갱도에서 우는 바람','우물 바닥의 별','봉인 서고의 마지막 사서','장부 밑바닥의 주인'][H.i],lv:blv,hp:Math.round(hwInterp(HW_BREF,blv,'hp')*1.8),atk:Math.round(hwInterp(HW_BREF,blv,'atk')*1.15),xp:hwInterp(HW_BREF,blv,'xp')*2,coin:[blv*200,blv*320],vk:bid,s:2.8,bw:22,bh:15,spd:48,charge:280,summon:'hb'+bb[0]+'_c',
    drops:[['shard',1],['shard',1],['shard',1],['bond',0.5],['glow',1],['hunt_ticket',1],['hp3',1],['mp3',1]]});
  HUNT_DUN[tw]={hub:H.id,name:dname,boss:bid,last:tid(10)};
  QUESTS[tw+'_w']={kind:'repeat',name:dname+' 돌파',npc:H.ids.dun,repeat:{cd:604800},preLv:H.lv[0],blurb:'10층 · 주간',steps:[{need:{type:'floor',dungeon:tw,n:10},prog:dname+' 10층까지 내려가자'},{need:{type:'boss',mob:bid,n:1},prog:'10층의 주인을 쓰러뜨리자'}],
    start:['아래로 내려갈수록 녹틸이 세져요. 9층은 시간이 정해져 있고, 10층엔 주인이 있어요.','이번 주에 10층 주인을 쓰러뜨리면 상을 줄게요.'],prog:'',done:['살아 돌아왔군요. 이번 주 몫이에요.'],
    reward:{xp:{k:0.6},coin:H.lv[1]*800,items:[['bond',2],['glow',2],['shard',5],['hunt_ticket',3]]}};}
const _loadMap_hd=loadMap;loadMap=function(id,from){_loadMap_hd(id,from);for(const tw in HUNT_DUN){const D=HUNT_DUN[tw];if(id===D.last&&!enemies.some(e=>e.d.id===D.boss&&!e.gone))later(1.5,()=>{if(M.id===D.last)regBossSpawn(D.last,D.boss,20,18);});}};
/* ---------- 사냥 축제장: 5분, 요일마다 다른 축제 ---------- */
const EVT_KIND=[['황금 녹틸 축제','광닢 3배',{coin:3}],['짙은 녹틸 축제','짙은 녹틸이 자주 나온다',{elite:0.2}],['주문서 비','주문서가 잘 떨어진다',{scroll:0.04}],['경험의 밤','경험치 2배',{xp:2}],
  ['숫돌 바람','새김 숫돌이 잘 떨어진다',{whet:0.12}],['황금 녹틸 축제','광닢 3배',{coin:3}],['짙은 녹틸 축제','짙은 녹틸이 자주 나온다',{elite:0.2}]];
const evtToday=()=>EVT_KIND[new Date().getDay()];
for(const H of HUNT_HUBS){const bands=HUNT_BANDS.filter(b=>hubOf(b[0])===H),id='he'+(H.i+1),T=FIELD_T.C;
  const d={id,name:'사냥 축제장 · '+H.name.split(' · ')[0],theme:H.base,cols:T.cols,rows:T.rows,ground:T.ground,plats:[],climbs:[],spawns:[],props:[],bright:0.75,portals:[{c:2,r:T.ground-1,to:H.id,label:'축제장 나가기'}],npcs:[],start:{c:4,r:T.ground-1}};
  T.build(d,H.i+90);T.slots(d).forEach(([c,r,lay],i)=>{if(c<10)return;const b=bands[i%bands.length],mid='hb'+b[0]+'_'+'abc'[i%3];if(lay===2&&!MOBS[mid].fly)return;d.spawns.push([c,r,mid]);});
  for(let c=14;c<d.cols-6;c+=10)d.props.push([c,'lamp']);const m=buildMap(d);Object.assign(m,{field:'evt',evt:H.i,lvRange:H.lv,regen:1.5,eliteP:0.06,region:'evt'});FIELD_BY[id]={no:'EVT',name:d.name,type:'C',entry:null,boss:null};}
function evtEnter(H){if(etcHas('hunt_ticket')<=0){toast('사냥 축제 입장권이 없다 · 의뢰판 일일 퀘스트·우두머리에게서 얻는다',3);return;}
  useBagTake('hunt_ticket');const ev=evtToday();S.evt={end:S.time+300,hub:H.id,kind:ev,kills:0,xp:0};goMap('he'+(H.i+1));later(0.5,()=>toast('사냥 축제 · '+ev[0]+' · '+ev[1]+' · 5분',3));if(ev[2].elite)MAPS['he'+(H.i+1)].eliteP=ev[2].elite;else MAPS['he'+(H.i+1)].eliteP=0.06;}
const etcHas=id=>(S.inv.use[id]||0)+(S.inv.etc[id]||0);
function useBagTake(id){for(const b of [S.inv.use,S.inv.etc])if(b[id]){b[id]--;if(b[id]<=0)delete b[id];return;}}
const _harvest_evt=harvest;harvest=function(e,full){const was=e.gone;_harvest_evt(e,full);if(was||e.noReward||!S.evt||!M.evt&&M.evt!==0)return;const k=S.evt.kind[2];S.evt.kills++;
  if(k.coin&&e.d.coin){const c=Math.round((e.d.coin[0]||0)*(k.coin-1));S.coins+=c;}
  if(k.scroll&&Math.random()<k.scroll){const l=SC_IDS.filter(x=>ITEMS[x].scroll.p<100);addItem(l[Math.floor(Math.random()*l.length)],1);}
  if(k.whet&&Math.random()<k.whet)addItem('whet',1);if(typeof dropLoot==='function'&&Math.random()<0.5)dropLoot(e);};
const _gainXP_evt=gainXP;gainXP=function(n,...a){if(S.evt&&M&&M.evt!=null){n=Math.round(n*1.5*((S.evt.kind[2].xp)||1));S.evt.xp+=n;}return _gainXP_evt(n,...a);};
const _updateTQ_evt=updateTQ;updateTQ=function(dt){_updateTQ_evt(dt);if(!S.evt)return;if(!M||M.evt==null){if(S.time>S.evt.end+2)S.evt=null;return;}
  if(S.time>=S.evt.end&&S.state==='play'){const e=S.evt;S.evt=null;toast('사냥 축제 끝 · 거둔 녹틸 '+e.kills+' · 경험치 +'+e.xp.toLocaleString(),4);logMsg('사냥 축제 결과 · 녹틸 '+e.kills+' · 경험치 '+e.xp.toLocaleString(),'#ffd080');goMap(e.hub);}};
function drawEvtTimer(){if(!S.evt||!M||M.evt==null)return;const left=Math.max(0,S.evt.end-S.time),mm=Math.floor(left/60),ss=Math.floor(left%60);
  rr(UW/2-130,40,260,34,8,'rgba(30,16,6,0.85)','#ffb040');otxt(S.evt.kind[0]+' · '+mm+':'+String(ss).padStart(2,'0')+' · '+S.evt.kills+'마리',UW/2,62,14,'#ffe08a','#2a1000','center','900');}
const _renderHUD_evt=renderHUD;renderHUD=function(){_renderHUD_evt();if(S.state==='play')try{drawEvtTimer();}catch(_){}};
/* ---------- 허브 NPC 대화 ---------- */
const _npcTalk_hw=npcTalk;npcTalk=function(id){const H=HUNT_HUBS.find(h=>h.ids&&Object.values(h.ids).includes(id));if(!H||npcQuestState(id))return _npcTalk_hw(id);
  const bands=HUNT_BANDS.filter(b=>hubOf(b[0])===H);
  if(id===H.ids.shop){talk(id,NPCNAME[id],['먼 길 왔네요. 물약부터 챙겨요.'],[{label:'물건 사고팔기',fn:()=>{S.shopList=['hp2','mp2','hp3','mp3','ret1','whet','hunt_ticket'];S.shopTab='buy';S.tradePages={};S.win='shop';}},{label:'그만두기',fn:()=>{}}]);return;}
  if(id===H.ids.guide){const rec=bands.find(b=>S.lv>=b[0]&&S.lv<b[0]+10)||bands.find(b=>S.lv<b[0])||bands[bands.length-1];
    talk(id,NPCNAME[id],['여긴 '+H.name+'. Lv'+H.lv[0]+'~'+H.lv[1]+' 사냥꾼이 모이는 곳이에요.','지금 Lv'+S.lv+'이면 「Lv'+rec[0]+' · '+rec[1]+'」을(를) 추천해요. 출구는 마을 가운데 줄지어 있어요.',KT.winMap+' 키로 지도를 보면 구간과 보스, 던전이 한눈에 보여요.'],
      [{label:'추천 사냥터로 바로 가기',fn:()=>goMap('hb'+rec[0])},{label:'이야기로 돌아가기',fn:()=>goMap(storyHome())},{label:'그만두기',fn:()=>{}}]);return;}
  if(id===H.ids.dun){const D=HUNT_DUN['hd'+(H.i+1)],best=(S.floorBest||{})['hd'+(H.i+1)]||0;
    talk(id,NPCNAME[id],['「'+D.name+'」 입구예요. 10층까지, 층마다 녹틸을 모두 거둬야 아래로 내려가요.','9층은 시간이 정해져 있고 10층엔 주인이 있어요. 지금까지 '+best+'층까지 내려갔어요.'],
      [{label:'1층부터 들어가기',fn:()=>goMap('hd'+(H.i+1)+'_1')}].concat(best>=5?[{label:'5층부터 들어가기',fn:()=>goMap('hd'+(H.i+1)+'_5')}]:[]).concat([{label:'그만두기',fn:()=>{}}]));return;}
  if(id===H.ids.evt){const ev=evtToday();talk(id,NPCNAME[id],['오늘은 「'+ev[0]+'」! '+ev[1]+'.','입장권 한 장이면 5분 동안 녹틸이 끝없이 몰려와요. 경험치도 1.5배.','입장권: '+etcHas('hunt_ticket')+'장'],
      [{label:'입장권 내고 들어가기',fn:()=>evtEnter(H)},{label:'그만두기',fn:()=>{}}]);return;}
  if(id===H.ids.board){talk(id,NPCNAME[id],['구간마다 사냥 의뢰인이 사냥터 입구에 서 있어요. 첫 사냥 → 재료 → 우두머리 순서예요.','우두머리를 쓰러뜨리면 그 사냥터의 일일 의뢰가 열리고, 축제 입장권을 줘요.'],[{label:'알겠다',fn:()=>{}}]);return;}
  return _npcTalk_hw(id);};
/* ---------- 2부 1장: 이야기 / 사냥 모드 고르기 ---------- */
const _loadMap_mode=loadMap;loadMap=function(id,from){_loadMap_mode(id,from);if(S.modeAsked||!chDone('c12')||S.state==='title')return;const ch=CHAPTERS.find(c=>c.id==='p2c1');if(!ch||!(ch.maps||[]).some(m=>(m.id||m)===id))return;
  S.modeAsked=1;later(1.2,()=>talk('','',['(1부가 끝났다. 「긴 밤」이 시작되기 전, 숨을 고를 수 있다.)','(이야기를 이어 갈 수도 있고, 사냥꾼 나루에서 실력을 다질 수도 있다. 어느 쪽을 골라도 나중에 바꿀 수 있다.)'],
    [{label:'이야기를 따라간다',fn:()=>{S.playMode='story';S.visitedVillages=S.visitedVillages||{};S.visitedVillages.hub1=true;toast('이야기 모드 · 사냥꾼 나루는 마을 이동진에서 언제든 갈 수 있다',3.5);save();}},
     {label:'사냥 모드 (사냥꾼 나루로)',fn:()=>{S.playMode='hunt';S.visitedVillages=S.visitedVillages||{};S.visitedVillages.hub1=true;S.waypointTo='hub1';goMap('hub1');later(1,()=>toast('사냥 모드 · 안내인에게 말을 걸어 보자 · 「이야기로 돌아가기」 출구로 언제든 이야기로',4));save();}}]));};
XKEYS.push('modeAsked','playMode');
/* 이야기 맵에서도 허브로: 2부 1장 탑 앞 출구 */
{const ch=CHAPTERS.find(c=>c.id==='p2c1');const home=ch&&ch.home;if(home&&MAPS[home])addEntry(home,{c:6,r:(MAPS[home].start||{r:16}).r,to:'hub1',label:'사냥꾼 나루',hidden:()=>!S.modeAsked});}
/* 가이던스: 구간 보스는 그 사냥터로 */
const _qTarget_hw=qTarget;qTarget=function(id){const n=id!=='__main'&&QUESTS[id]&&qSt(id)&&qSt(id).st==='on'?qNeed(id):null;
  if(n&&n.type==='boss'&&HUNT_BOSS_MAP[n.mob]){const m=HUNT_BOSS_MAP[n.mob];return {maps:[m],label:MOBS[n.mob].name,pt:()=>null};}
  if(n&&n.type==='floor'&&HUNT_DUN[n.dungeon]){const D=HUNT_DUN[n.dungeon];return {maps:[D.hub],label:D.name+' 입구 · 던전지기',pt:npcPt(HUNT_HUBS.find(h=>h.id===D.hub).ids.dun)};}
  return _qTarget_hw(id);};

/* ---------- 지도 보기 (M) ---------- */
KEY_ACTIONS.forEach(g=>{if(g[0]==='창'&&!g[1].some(a=>a[0]==='winMap'))g[1].splice(5,0,['winMap','지도']);});
if(!codesFor('winMap').length&&!KEYMAP.KeyM)KEYMAP.KeyM='winMap';if(!KEY_DEFAULT.KeyM)KEY_DEFAULT.KeyM='winMap';/* 「처음 설정으로」에도 지도 키가 남게 */
const _updateTQ_map=updateTQ;updateTQ=function(dt){_updateTQ_map(dt);if(pressed.winMap&&S.state==='play'){S.win=S.win==='atlas'?null:'atlas';S.atlasTab=S.atlasTab||'hunt';}};
function drawAtlas(){const x=50,y=30,w=860,h=460;panel(x,y,w,h,'지도 · 현재 '+(M?M.name:''));
  [['hunt','사냥 세계'],['world','마을·지역']].forEach(([k,n],i)=>btn(x+14+i*110,y+38,104,26,n,()=>{S.atlasTab=k;},S.atlasTab===k));
  txt('Lv'+S.lv+' · 노란 칸 = 지금 레벨에 맞는 곳 · 초록 테두리 = 지금 있는 곳 · 이동진 등록한 곳만 이동',x+250,y+56,11,'#6a5a40','left','700');
  const here=M&&M.id,vis=S.visitedVillages||{},near=typeof waypointAvailable==='function'&&waypointAvailable();
  if(S.atlasTab==='hunt'){HUNT_HUBS.forEach((H,hi)=>{const cx=x+14+hi*168,cy=y+74,cw=160;const bands=HUNT_BANDS.filter(b=>hubOf(b[0])===H);
      rr(cx,cy,cw,56,7,here===H.id?'#e1f0e5':'#fff4dc',here===H.id?'#4a9a5a':'#c8a060');txtFit(H.name.split(' · ')[0],cx+8,cy+18,cw-16,13,'#3a2a10','900');txt('Lv'+H.lv[0]+'~'+H.lv[1]+' 허브',cx+8,cy+34,10,'#7a5a2a','left','700');
      btn(cx+cw-60,cy+30,54,22,vis[H.id]?(here===H.id?'여기':'이동'):'미방문',()=>{if(travelVillage(H.id))S.win=null;},false,!vis[H.id]||here===H.id||!near);
      bands.forEach((b,j)=>{const by=cy+62+j*58,id='hb'+b[0],on=S.lv>=b[0]&&S.lv<b[0]+10,B=HUNT_BAND_BY[id],done3=qSt(id+'_3')&&qSt(id+'_3').st==='done';
        rr(cx,by,cw,52,6,on?'#fff0b0':'#fffaf0',here===id?'#4a9a5a':'#d8c8a0');txtFit('Lv'+b[0]+' · '+b[1],cx+8,by+16,cw-16,12,'#3a2a10','800');
        txtFit('보스 '+B.bossName+(done3?' ✓':''),cx+8,by+31,cw-70,10,done3?'#4a7a3a':'#8a5a3a','600');txt('퀘스트 '+['_1','_2','_3'].filter(s=>qSt(id+s)&&qSt(id+s).st==='done').length+'/3',cx+8,by+45,10,'#6a5a40','left','600');
        btn(cx+cw-58,by+26,52,22,vis[id]?(here===id?'여기':'이동'):'미방문',()=>{if(travelVillage(id))S.win=null;},false,!vis[id]||here===id||!near);});
      const D=HUNT_DUN['hd'+(H.i+1)],best=(S.floorBest||{})['hd'+(H.i+1)]||0,dy=cy+62+5*58;if(dy+40<y+h){rr(cx,dy,cw,36,6,'#efe4f8','#8a6ab0');txtFit('던전 · '+D.name,cx+8,dy+15,cw-16,11,'#3a2a50','800');txt('최고 '+best+'/10층',cx+8,dy+30,10,'#5a4a70','left','600');}});
    if(!near)txt('※ 이동은 마을 이동진 앞에서만 할 수 있다',x+14,y+h-14,11,'#a8432a','left','700');}
  else{const list=VILLAGE_IDS.filter(id=>!/^hb\d|^hub/.test(id));list.forEach((id,i)=>{const col=i%3,row=Math.floor(i/3),cx=x+14+col*280,cy=y+74+row*40;if(cy>y+h-50)return;const known=!!vis[id],lv=typeof villageMobLv==='function'?villageMobLv(id):null;
      rr(cx,cy,272,34,6,here===id?'#e1f0e5':known?'#fff8ea':'#e8e0d0',here===id?'#4a9a5a':'#c8b48a');txtFit(MAPS[id].name,cx+8,cy+15,190,12,known?'#3a2a10':'#8a8070','800');txt(lv?'주변 Lv'+lv:'',cx+8,cy+29,10,'#7a6a50','left','600');
      btn(cx+214,cy+5,52,24,known?(here===id?'여기':'이동'):'미방문',()=>{if(travelVillage(id))S.win=null;},false,!known||here===id||!near);});
    if(!near)txt('※ 이동은 마을 이동진 앞에서만 할 수 있다',x+14,y+h-14,11,'#a8432a','left','700');}}
const _drawWin_atlas=drawWin;drawWin=function(){if(S.win==='atlas')return drawAtlas();return _drawWin_atlas();};

/* 바탕 모습이 다른 몬스터의 색 변형(RAMPS)이면 그 모습을 그대로 쓴다(색 변형의 변형은 그릴 수 없다) */
for(const id of Object.keys(MOBS))if(/^(hb\d+|hd\d)_/.test(id)){const R=RAMPS[MOBS[id].vk];if(R&&!MV[R.base]){MOBS[id].vk=R.base;delete RAMPS[id];}}
/* 필드 보스 자리 계산(bossAt)이 맵의 ground를 쓰는데, 만든 맵에는 ground가 남지 않아 보스 위치가 NaN이 되던 문제: 모든 사냥터에 채워 둔다 */
for(const [id,F] of Object.entries(FIELD_BY))if(MAPS[id]&&MAPS[id].ground==null&&FIELD_T[F.type])MAPS[id].ground=FIELD_T[F.type].ground;
/* ---------- 마무리: 그림·드롭·밸런스를 다른 몬스터·NPC와 같은 규칙으로 ---------- */
const HW_ALIAS={};for(const H of HUNT_HUBS){HW_ALIAS[H.ids.shop]='svend';HW_ALIAS[H.ids.guide]='captain';HW_ALIAS[H.ids.dun]='warden';HW_ALIAS[H.ids.evt]='vend';HW_ALIAS[H.ids.board]='scribe';}
for(const b of HUNT_BANDS)HW_ALIAS['hq'+b[0]]='porter';
{const has0=GameArt.has,draw0=GameArt.draw;GameArt.has=id=>has0(HW_ALIAS[id]||id);GameArt.draw=(ctx,id,...a)=>draw0(ctx,HW_ALIAS[id]||id,...a);
  if(GameArt.storyCast)for(const id in HW_ALIAS)if(!GameArt.storyCast.ids.includes(id))GameArt.storyCast.ids.push(id);}
for(const id of Object.keys(MOBS))if(/^(hb\d+|hd\d)_/.test(id)){LevelLoot.apply(MOBS[id]);for(const row of MOBS[id].drops||[])if(LevelLoot.common.has(row[0])&&row[1]<1&&!row._lo){row[1]*=0.75;}}
if(typeof HuntBalance!=='undefined'&&HuntBalance.apply)HuntBalance.apply();

/* 귀환 쪽지: 사냥 구간 맵·던전·축제장에서는 그 구간의 허브 마을로 (이야기 진행과 상관없이) */
function huntHubOf(mid){if(!mid)return null;let m=/^hb(\d+)/.exec(mid);if(m){const B=HUNT_BAND_BY['hb'+m[1]];return B?B.hub:null;}
  m=/^h[de](\d)/.exec(mid);if(m){const H=HUNT_HUBS[+m[1]-1];return H?H.id:null;}return null;}
{const _up_ret=usePotion;usePotion=function(id){if(id==='ret1'&&(S.inv.use.ret1||0)>0){const hub=huntHubOf(M&&M.id);
   if(hub){if(S.bossActive){toast('보스와 싸우는 중에는 쓸 수 없다');return;}if(S.evt&&M.evt!=null)S.evt.end=S.time;goMap(hub);S.inv.use.ret1--;if(S.inv.use.ret1<=0)delete S.inv.use.ret1;return;}}
  return _up_ret(id);};}
if(ITEMS.ret1)ITEMS.ret1.desc='사냥터에서는 가까운 마을(사냥 구간은 그 허브)로 돌아간다 · 엔딩 뒤에는 루센 마을로도';
