/* 2탄 이야기 뒤 사냥터 G16~G24 (Lv70~200): 섬들이 닿고 해가 다시 돌자, 빛이 흐르는 길을 따라 짐승과 정령이 돌아왔다.
   몬스터 그림·정의는 p9zx_beasts(공용). 이야기를 끝냈거나 Lv65가 되면 지도의 「사냥터」 탭에서 열린다. */
const G2_WILDS=[
  /* [맵, 이름, 테마, 지도 장소, dx, dy, 레벨, [무리, 동물 번호들], [무리, 정령 번호들], 돌아가는 맵, 문 이름] */
  ['g2f_w16','G16 · 루센 봄 언덕','g_lusen_spring','lusen',12,10,70,['field',[0,3]],['field',[1,2]],'g1c2rocks','루센 갯바위로'],
  ['g2f_w17','G17 · 이렌 산호 얕은 바다','g_iresea','irene',14,-10,85,['water',[0,3]],['water',[0,1]],'g2f_irene','이렌 앞바다로'],
  ['g2f_w18','G18 · 에이라 눈 벌판','g_eira_ice','eira',-14,12,100,['ice',[0,1]],['ice',[0,1]],'g2f_coffin','침묵의 관 얼음길로'],
  ['g2f_w19','G19 · 고르딘 소금 협곡','g_saltplain','gordin',14,12,115,['desert',[0,1]],['desert',[0,1]],'g2f_steps','노역자의 계단으로'],
  ['g2f_w20','G20 · 란 포구 바람 절벽','g_ranport','ran',-14,-14,130,['wind',[1,0]],['wind',[0,1]],'g2f_port','란 포구로'],
  ['g2f_w21','G21 · 매듭섬 화산재 언덕','g_ashisle','knot',14,-12,145,['fire',[1,0]],['fire',[0,1]],'g2f_dead','죽은 섬으로'],
  ['g2f_w22','G22 · 카논 지붕길','g_plaza','kanon',-14,-12,160,['mech',[0,3]],['mech',[0,1]],'g2f_canal','먹물 수로로'],
  ['g2f_w23','G23 · 처음 · 하얀 땅 언저리','g_origin','first',14,12,175,['desert',[3,2]],['desert',[2,0]],'g1c2rocks','루센으로 돌아가기'],
  ['g2f_w24','G24 · 공허 가장자리','g_voidedge','void',-14,14,190,['shadow',[2,0]],['shadow',[0,1]],'g2f_echo','먹힌 소리의 물가로']];
const G2_WILD_IDS=new Set(G2_WILDS.map(w=>w[0]));
for(const [id,name,theme,pl,dx,dy,lv,[as,ai],[ss,si],back,label] of G2_WILDS){
  const A=ai.map(i=>BZ_SETS[as].a[i]),Sp=si.map(i=>BZ_SETS[ss].s[i]);
  const drops=[['hp4',0.12],['mp4',0.08]].concat(g2gear(g2T6,0.004),typeof G2_DGEAR_ID!=='undefined'?G2_DGEAR_ID[6].map(x=>[x,0.006]):[]);
  const mk=([fam,nm,pal],L,K)=>{const id2=bzDef(fam,nm,pal,L,{hp:(40+3.4*L*L)*(K||1),atk:5+4.75*L,xp:10+.85*L*L,coin:[7*L,10.5*L],drops});return id2;};
  const a=mk(A[0],lv),b=mk(Sp[0],lv+4),c=mk(A[1],lv+8),el=mk(Sp[1],lv+10,3.5);MOBS[el].elite=true;MOBS[el].name='큰 '+MOBS[el].name;MOBS[el].bw=Math.round(MOBS[el].bw*1.4);MOBS[el].bh=Math.round(MOBS[el].bh*1.4);
  g2FieldMap(id,name,theme,[a,b,c,el],back,label);
  /* 정령은 공중에도: 위층 자리 몇 개를 정령으로 */
  const m=MAPS[id];m.spawns.forEach((s,i)=>{if(s.r<=14&&i%2)s.mob=b;});
  G2AT_F.push([id,pl,dx,dy]);}
{const _fo=g2FieldOpen;g2FieldOpen=function(id){if(G2_WILD_IDS.has(id))return chDone('g3c12')||S.lv>=65||!!(S.g2.fvis||{})[id];return _fo(id);};}
