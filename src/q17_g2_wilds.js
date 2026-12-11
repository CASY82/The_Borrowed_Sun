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
/* ---------- G16~G24 사냥터 재료 · 기록원 · 사냥터 주인 (q15b의 G01~G15와 같은 틀) ---------- */
const G2_WILD_EXTRA={/* 맵: [재료 id, 재료 이름, 색, 주인 이름, 주인 패턴] */
  g2f_w16:['g2m_w16','봄 언덕 들꽃씨','#f0d070','봄 언덕의 큰 짐승',{dash:5,summon:0}],
  g2f_w17:['g2m_w17','산호 얕은 물 진주','#f0e0f0','얕은 바다를 지키는 것',{slam:6,summon:0}],
  g2f_w18:['g2m_w18','눈 벌판 서리 깃','#e0f0ff','눈 벌판의 흰 우두머리',{slam:5,dash:7}],
  g2f_w19:['g2m_w19','협곡 소금 이빨','#f8f0e0','소금 협곡의 늙은 짐승',{dash:4,shield:1}],
  g2f_w20:['g2m_w20','절벽 바람 깃털','#c8f0f0','바람 절벽의 늙은 짐승',{pull:6,summon:0}],
  g2f_w21:['g2m_w21','화산재 불씨 비늘','#ff9a50','화산재 언덕의 불 짐승',{slam:5,summon:0}],
  g2f_w22:['g2m_w22','지붕길 톱니 껍질','#c8b080','지붕길을 도는 쇠 짐승',{dash:5,shield:1}],
  g2f_w23:['g2m_w23','하얀 땅 첫 모래','#fff8e8','처음 땅 언저리의 큰 그림자',{pull:6,slam:5}],
  g2f_w24:['g2m_w24','공허 가장자리 메아리 조각','#9aa0c0','공허 가장자리에서 돌아온 것',{pull:5,slam:5,summon:0}]};
for(const [id,name,,,,,lv,[as,ai]] of G2_WILDS){const X=G2_WILD_EXTRA[id];if(!X)continue;const [mat,nm,col,bname,pat]=X,md=MAPS[id],no='G'+name.slice(1,3);
  ITEMS[mat]={name:nm,type:'etc',icon:'crystal',color:[col,col,'#ffffff'],sell:Math.round(6*(lv+10)),desc:md.name+'에서 나는 재료. 기록원이 찾는다'};
  G2_FMAT[id]=[mat,0.3];
  /* 기록원 */
  const nid='g2rec'+no.slice(1);LOOK[nid]=LOOK.scribe||LOOK.g2scribe;NPCNAME[nid]='사냥터 기록원';if(!md.npcs.some(n=>n.id===nid))md.npcs.push({id:nid,c:8,r:md.ground!=null?md.ground-1:22});
  const n=20,pl=md.name.split(' · ')[1];
  QUESTS['g2r_'+no]={kind:'field',name:pl+' 기록',npc:nid,field:id,repeat:{cd:3600},need:{type:'item',item:mat,n},blurb:nm+' '+n+'개',
    start:['해가 다시 돌고 나서 짐승과 정령이 이 길로 돌아왔어요. 무엇이 돌아왔는지 아직 아무도 안 적었어요.',nm+' '+n+'개만 모아다 줄래요? 다음 사람이 덜 헤매라고요.'],
    startAgain:'또 '+nm+' '+n+'개 부탁해요. 돌아온 것들의 장부는 이제 시작이에요.',prog:nm+' '+n+'개를 모으자',done:['고마워요. 이 장은 당신 이름으로 적을게요.'],
    reward:{xp:{k:0.3},coin:()=>S.lv*40,items:[['hp4',3]]},again:{xp:{k:0.12},coin:()=>S.lv*25,items:[['hp4',2]]}};
  QUESTS['g2b_'+no]={kind:'daily',name:pl+'의 주인',npc:nid,field:id,repeat:'daily',dailyGroup:'g2boss',dailyCap:5,need:{type:'boss',map:id,n:1},blurb:'사냥터 주인 1',
    start:['여기서 오래 사냥하면 큰 게 하나 내려와요. 돌아온 것들 중에 제일 오래 산 녀석이요.','쓰러뜨리면 재료를 한 움큼 남겨요. 오늘 한 번만 부탁해요.'],prog:'사냥터에서 오래 사냥하면 주인이 나온다 (약 60마리)',done:['봤어요. 오늘 장은 이걸로 됐어요.'],
    reward:{xp:{k:0.5},coin:()=>S.lv*80,items:[['hp4',4]]}};
  /* 사냥터 주인: 그 땅 짐승 중 땅을 걷는 것을 크게 (나는 것만 있으면 나는 것) */
  const fams=BZ_SETS[as].a,pick=fams.find(f=>!BZ_FAM[f[0]].fly)||fams[ai[0]],L=lv+14;
  const bid=bzDef(pick[0],bname,pick[2],L,{hp:(40+3.4*L*L)*9,atk:(5+4.75*L)*0.8,xp:(10+.85*L*L)*12,coin:[L*70,L*100],drops:[['hp4',1]]});const B=MOBS[bid];
  B.name=bname;B.bw=Math.round(B.bw*1.9);B.bh=Math.round(B.bh*1.9);B.elite=false;B.g2dt=6;
  const p=Object.assign({},pat);if('summon' in p){const sm=md.spawns[0]&&md.spawns[0].mob;if(sm)p.summon=[sm,8,3];else delete p.summon;}
  B.midp=p;B.fbossOf=id;G2_FBOSS[id]=[bid,null,bname,p];}
/* G16~G24 재료 그림: assets/g2-materials-wild-v1.png (3×3, tools/gen-g2-wild-materials.py) */
{const im=new Image(),ids=Object.values(G2_WILD_EXTRA).map(x=>x[0]),cache={};im.src='./assets/g2-materials-wild-v1.png';const _ic=icon;
  icon=function(id){const key=typeof iid==='function'?iid(id):id,n=ids.indexOf(key);if(n<0||!im.naturalWidth)return _ic(id);if(cache[key])return cache[key];
    const c=mkC(32,32),x=c.getContext('2d'),sw=im.naturalWidth/3,sh=im.naturalHeight/3;x.imageSmoothingEnabled=true;x.drawImage(im,n%3*sw,Math.floor(n/3)*sh,sw,sh,0,0,32,32);return cache[key]=c;};}
