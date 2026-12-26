/* ===== 엔딩 후 허브 · 이나의 뱃길 · 덧붙인 장 · 각성 시험 장소 (기획서 4.6 · 6.5 · 3.3) ===== */
const cleared=()=>chDone('p3c12');
/* 허브: 루센 마을 · 첫 등대로 가는 포털 · 엔딩 후 NPC */
MAPS.town.npcs.push({id:'miru',c:18,r:17,show:cleared},{id:'ina',c:56,r:17,show:cleared});
MAPS.town.portals.push({c:7,r:17,to:'p3c12lusen',label:'첫 등대',hidden:()=>!cleared()});
MAPS.p3c12lusen.npcs.push({id:'echo',c:54,r:8,show:cleared});
const goramHome=MAPS.gordin.npcs.find(n=>n.id==='goram');
const goramStoryShow=goramHome.show;goramHome.show=()=>goramStoryShow()||cleared();
for(const m of ['p3c12eira','p3c12first','gordin'])addEntry(m,{c:m==='gordin'?20:3,r:MAPS[m].rows-4,to:'town',label:'뱃길 · 루센 마을로',hidden:()=>!cleared()});
const _respawn_h=respawn;respawn=function(){_respawn_h();if(cleared()&&M.id!=='town'){loadMap('town',null);}};
/* 바르트: 엔딩 후 고레벨 소모품 · 귀환 쪽지 */
const HUB_SHOP=()=>['hp2','mp2','hp3','mp3'].concat(S.lv>=60?['hp4']:[],S.lv>=70?['mp4']:[],S.lv>=110?['hp5']:[],S.lv>=190?['hp6']:[],['ret1']);
const _npcTalk_h=npcTalk;npcTalk=function(id){if(qHasTalk(id))return _npcTalk_h(id);
  if(id==='bart'&&!npcQuestState(id)){talk('bart',NPCNAME.bart,['어서 와. 광닢만 있으면 돼.'],[{label:'물건 사고팔기',fn:()=>{S.shopList=cleared()?HUB_SHOP():null;S.win='shop';}},{label:'그만두기',fn:()=>{}}]);return;}
  /* 이나: 퀘스트를 받을 수 있거나 진행 중이어도 뱃길은 늘 고를 수 있다. 막으면 퀘스트 목적지와 3차 각성 시험장에 못 간다 */
  if(id==='ina'&&cleared()){const qs=npcQuestState(id);if(!qs){ferryOpen(0);return;}
    if(qs.mark!=='?'){const q=QUESTS[qs.q],offer=qs.mark==='!',ch=[{label:'뱃길 타기',fn:()=>later(0.05,()=>ferryOpen(0))},{label:'그만두기',fn:()=>{}}];
      if(offer)ch.unshift({label:'「'+q.name+'」',fn:()=>later(0.05,()=>offerQuest(id,qs.q))});talk('ina','이나',[offer?'할 이야기가 있어. 배도 준비돼 있고.':qStep(qs.q).prog||q.prog],ch);return;}}
  if(id==='goram'&&M.id==='gordin'&&cleared()&&!npcQuestState(id)){talk('goram','고람',['화덕에 다시 불이 들어갔다. 빛을 쇠에 새기는 법은 아르타 대장장이가 안다.'],[{label:'빛 새기기',fn:openEnhance},{label:'그만두기',fn:()=>{}}]);return;}
  if(id==='miru'&&M.id==='town'&&!npcQuestState(id)){talk('miru','미루',['해가 제날에 와. 루센 사람들이 이제 해를 배웅하지 않아.']);return;}
  if(id==='echo'&&!npcQuestState(id)){talk('echo','에코',['(에코가 렌즈 곁에서 조용히 빛을 본다.)']);return;}
  _npcTalk_h(id);};
/* 귀환 쪽지 · 백지 장부 · 물약 고르기 */
const _usePotion_h=usePotion;usePotion=function(id){if(id==='ret1'||id==='blank'){const n=S.inv.use[id]||0;if(!n)return;
    if(id==='ret1'){if(S.bossActive){toast('보스와 싸우는 중에는 쓸 수 없다');return;}const to=M.field&&S.fieldRet&&MAPS[S.fieldRet.map]?S.fieldRet.map:cleared()?'town':null;if(!to||M.safe){toast('여기서는 쓸 수 없다');return;}goMap(to);}
    else{resetSkills();toast('스킬 창에서 무료 초기화 가능 · 백지 장부는 보관됩니다');return;}
    S.inv.use[id]=n-1;if(S.inv.use[id]<=0)delete S.inv.use[id];return;}return _usePotion_h(id);};
hpPick=function(){const u=S.inv.use,ch=A();const L=Object.keys(u).filter(k=>u[k]>0&&ITEMS[k]&&ITEMS[k].heal&&ITEMS[k].heal.hp).sort((a,b)=>ITEMS[b].heal.hp-ITEMS[a].heal.hp);if(!L.length)return 'hp1';
  const need=ch.st.hpMax-ch.hp;const fit=L.filter(k=>ITEMS[k].heal.hp>=ch.st.hpMax*0.4);return (fit.length?fit[fit.length-1]:L[0]);};
/* 이나의 뱃길 */
function ferryList(){const L=[];for(const F of FIELDS){const lo=F.lv[0];let ok=F.no<='F08'?!!(S.fieldSeen&&S.fieldSeen[F.id]):S.lv>=lo-10;if(F.no>='F13'&&F.no<'F25'&&awLv2()<2)ok=false;if(F.no==='F25'&&awLv2()<3)ok=false;
    if(ok)L.push({label:F.no+' '+F.name+' ('+(30*lo).toLocaleString()+')',to:F.id,fare:30*lo});}
  L.push({label:'카르덴 (500)',to:'kd_town',fare:500},{label:'에이라 남쪽 끝 (500)',to:'p3c12eira',fare:500},{label:'처음 · 빛의 기둥 (500)',to:'p3c12first',fare:500},{label:'고르딘 (500)',to:'gordin',fare:500});
  if(MAPS.hr_town)L.push({label:'홍로섬 (1,000)',to:'hr_town',fare:1000});if(MAPS.as_town&&awLv2()>=2)L.push({label:'아스텔 (3,000)',to:'as_town',fare:3000});if(MAPS.nx_town&&awLv2()>=3)L.push({label:'녹스 밤시장 (6,000)',to:'nx_town',fare:6000});
  if(qActive('aw3s'))L.unshift({label:'시험 · 처음의 그림자',to:'aw_pillar',fare:0});if(qActive('aw3b'))L.unshift({label:'시험 · 마지막 등 지키기',to:'aw_ledger',fare:0});return L;}
function awLv2(){return Math.max(awLvOf('seon'),awLvOf('bran'));}
function ferryOpen(page){const L=ferryList(),per=5,pages=Math.ceil(L.length/per);page=Math.min(page,pages-1);const ch=L.slice(page*per,page*per+per).map(o=>({label:o.label,fn:()=>{if(S.coins<o.fare){toast('광닢이 모자라다');return;}S.coins-=o.fare;goMap(o.to);}}));
  if(pages>1)ch.push({label:'다음 ▶',fn:()=>later(0.05,()=>ferryOpen((page+1)%pages))});ch.push({label:'그만두기',fn:()=>{}});
  talk('ina','이나',[page?'어디로 갈까? ('+(page+1)+'/'+pages+')':'배는 아직 남아. 어디로 데려다줄까?'],ch);}
/* 각성 시험 장소 */
regTheme('aw_pillar_t','firstisle',{});
buildMap({id:'aw_pillar',name:'처음 · 기둥 앞',cols:80,rows:20,theme:'firstisle',bright:0.7,ground:17,props:[[10,'ruin'],[40,'pillar'],[70,'ruin']],portals:[{c:2,r:16,to:'town',label:'뱃길 · 루센 마을로'}],start:{c:4,r:16}});
buildMap({id:'aw_ledger',name:'에이라 · 마지막 등 앞',cols:70,rows:20,theme:'eira_hall',bright:0.5,ground:17,props:[[35,'lamp'],[20,'shelf'],[50,'shelf']],portals:[{c:2,r:16,to:'town',label:'뱃길 · 루센 마을로'}],start:{c:6,r:16}});
RAMPS.awshadow={base:'norm',ramp:['#1a1206','#5a4a2a','#fff4d0']};defMob('awshadow',{name:'처음의 그림자',lv:105,hp:15000000,atk:800,xp:0,coin:[0,0],vk:'awshadow',s:3,bw:22,bh:15,spd:46,charge:260,summon:'f15a',drops:[]});
RAMPS.awguard={base:'ink',ramp:['#0a1020','#3a4a6a','#c8d8f0']};defMob('awguard',{name:'등을 노리는 그늘',lv:102,hp:120000,atk:470,xp:0,coin:[0,0],vk:'awguard',spd:50,drops:[]});
const _loadMap_h=loadMap;loadMap=function(id,from){_loadMap_h(id,from);
  if(id==='aw_pillar'&&qActive('aw3s')&&!enemies.some(e=>e.d.id==='awshadow'&&!e.gone))later(2,()=>{if(M.id==='aw_pillar')regBossSpawn('aw_pillar','awshadow',50,16);});
  if(id==='aw_ledger'&&qActive('aw3b')){S.guardT=60;toast('마지막 등을 60초 지키자',3);}else S.guardT=0;
  if(id==='town'&&cleared()&&!S.hubSeen){S.hubSeen=1;later(1,()=>toast('엔딩 이후 · 미루에게 말을 걸어 보자 (덧붙인 장) · 이나의 뱃길로 사냥터와 지역에 갈 수 있다',5));}};
REG_TICKS.push(dt=>{if(M.id!=='aw_ledger'||!(S.guardT>0))return;S.guardT-=dt;S.guardSp=(S.guardSp||0)-dt;if(S.guardSp<=0){S.guardSp=5;for(const c of [6,64]){const e=mkMob('awguard',c,16,null);e.temp=true;e.hpShow=3;enemies.push(e);}}
  if(S.guardT<=0){for(const o of enemies)if(o.temp&&!o.gone){o.gone=true;o.dis=0.5;}qBump('awk',1,{key:'b_guard'});toast('등을 지켰다',3);}});
/* 덧붙인 장 ep01~ep10 */
const EP=(o)=>Object.assign({kind:'main'},o);
Object.assign(QUESTS,{
  ep01:EP({name:'덧붙인 장 1 · 배웅하지 않는 아침',npc:'miru',preClear:true,blurb:'넬·바르트·이나와 이야기',
    steps:[{need:{type:'talk',npc:'nel'},prog:'넬과 이야기하자',say:['해가 제날에 와. 등잔표 없이도 창이 밝아.']},{need:{type:'talk',npc:'bart'},prog:'바르트와 이야기하자',say:['배급소 문은 이제 안 열어도 돼. 잡화는 남았지만.']},{need:{type:'talk',npc:'ina'},prog:'이나와 이야기하자',say:['나는 바다로 돌아가. 그래도 배는 남아. 어디든 데려다줄게.']}],
    start:['루센 사람들이 이제 해를 배웅하지 않아.','다들 어떻게 지내는지 둘러볼래? 넬, 바르트, 이나.'],prog:'',done:['수첩에 한 줄 덧붙였어. 「배웅하지 않는 아침」.'],reward:{xp:{k:0.15},coin:0,items:[['ret1',10]]}}),
  ep02:EP({name:'덧붙인 장 2 · 남은 배',npc:'ina',pre:'ep01',blurb:'아래불 끓는 계단 녹틸 50',need:{type:'harvest',map:'hf_lavastair',n:50},
    start:['아래불 쪽 계단이 끓어. 녹틸이 몰렸대. 데려다줄게. 쉰 마리만.'],prog:'아래불 · 끓는 계단에서 녹틸 50마리',done:['배는 그러라고 남은 거야.'],reward:{xp:{k:0.2},coin:10000,items:[]}}),
  ep03:EP({name:'덧붙인 장 3 · 빌리는 법만',npc:'miru',pre:'ep02',preLv:70,blurb:'2차 각성 시험 시작',need:{type:'cond',n:1,fn:()=>['aw2s','aw2b'].some(q=>S.quests[q])},
    start:['넌 아직 빌리는 법만 알지.',KT.winSkill+' 스킬 창의 각성 트리에서 2차 시험을 받아 봐.'],prog:'2차 각성 시험 하나를 시작하자 ('+KT.winSkill+' 스킬 창)',done:['그래. 돌려주는 법도 배우는 거야.'],reward:{xp:{k:0.2},coin:0,items:[['whet',5]]}}),
  ep04:EP({name:'덧붙인 장 4 · 남쪽 섬의 첫 축제',npc:'ina',pre:'ep03',blurb:'홍로섬 첫 의뢰',need:{type:'cond',n:1,fn:()=>!!(S.quests.hr01&&S.quests.hr01.st==='done')},
    start:['남쪽 홍로섬에서 처음으로 축제를 연대. 가 볼래?'],prog:'홍로섬에 가서 축제지기 아라의 첫 의뢰를 끝내자',done:['다녀왔구나. 불빛이 여기까지 보였어.'],reward:{xp:{k:0.25},coin:0,items:[['bond',1]]}}),
  ep05:EP({name:'덧붙인 장 5 · 쇠에 새긴 빛',npc:'goram',pre:'ep04',blurb:'장비 하나를 +5까지',need:{type:'enhance',to:5,n:1},
    start:['화덕에 다시 불이 들어갔다. 빛을 쇠에 새기는 법을 보여 주지.','장비 하나를 +5까지 새겨 와.'],prog:'장비 하나를 +5까지 빛 새김',done:['쓸 만하군. 대장장이는 쇠가 버티는지 먼저 두드려 본다.'],reward:{xp:{k:0.2},coin:0,items:[['glow',2]]}}),
  ep06:EP({name:'덧붙인 장 6 · 빈 장',npc:'lena',pre:'ep05',preAwWho:null,open:()=>awLv2()>=2,blurb:'에이라 남쪽 끝의 레나',
    steps:[{need:{type:'visit',map:'p3c12eira'},prog:'에이라 남쪽 끝에 가자'},{need:{type:'talk',npc:'lena'},prog:'레나와 이야기하자',say:['수첩의 빈 장을 넘겨 봐. 쓸 것이 아직 많아.']}],
    start:['에이라로 와 줄래요?'],prog:'',done:['빈 장이 남아 있다는 건 좋은 일이에요.'],reward:{xp:{k:0.25},coin:0,items:[],title:'덧붙인 장'}}),
  ep07:EP({name:'덧붙인 장 7 · 건네주러',npc:'miru',pre:'ep06',preLv:100,blurb:'3차 각성 시험 시작',need:{type:'cond',n:1,fn:()=>['aw3s','aw3b'].some(q=>S.quests[q])},
    start:['빌려주러가 아니라, 건네주러.','3차 시험을 받아 봐.'],prog:'3차 각성 시험 하나를 시작하자 ('+KT.winSkill+' 스킬 창)',done:['제때에.'],reward:{xp:{k:0.25},coin:30000,items:[]}}),
  ep08:EP({name:'덧붙인 장 8 · 거꾸로 가는 시계',npc:'ina',pre:'ep07',open:()=>awLv2()>=2,blurb:'아스텔',need:{type:'cond',n:1,fn:()=>!!(S.quests.as05&&S.quests.as05.st==='done')},
    start:['셈틀 북쪽 시계가 거꾸로 간대. 뱃사람들 이야기야.'],prog:'아스텔에서 다섯 번째 의뢰까지 끝내자',done:['정말 거꾸로 가더라?'],reward:{xp:{k:0.3},coin:0,items:[['whet',10]]}}),
  ep09:EP({name:'덧붙인 장 9 · 처음 듣는 소리',npc:'echo',pre:'ep08',open:()=>awLv2()>=3,blurb:'녹스 밤시장',need:{type:'cond',n:1,fn:()=>!!(S.quests.nx01&&S.quests.nx01.st==='done')},
    start:['(에코가 처음 듣는 소리를 따라 한다. 밤시장의 소리.)'],prog:'녹스 밤시장의 첫 의뢰를 끝내자',done:['(에코가 그 소리를 갖고 있겠다는 듯 조용해진다.)'],reward:{xp:{k:0.3},coin:0,items:[['bond',2]]}}),
  ep10:EP({name:'덧붙인 장 10 · 마지막 줄',npc:'miru',pre:'ep09',preLv:200,blurb:'네 지역의 이야기',need:{type:'cond',n:1,fn:()=>['kd08','hr08','as09','nx07'].every(q=>S.quests[q]&&S.quests[q].st==='done')},
    start:['네 지역의 이야기를 수첩에 붙이고 싶어.'],prog:'카르덴·홍로섬·아스텔·녹스 밤시장의 마지막 의뢰를 끝내자',done:['마지막 줄은 이거야.','또 와.'],reward:{xp:{k:0.6},coin:0,items:[['ep_ring',1]],title:'또 와를 들은 사람'}})});
ITEMS.ep_ring={name:'덧붙인 장의 끈',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#fff4d8','#ffb070','#a04a10'],stats:{str:30,dex:30,int:30,luk:30},price:0,reqLv:200,desc:'네 지역의 이야기를 묶은 끈'};
/* 변형 장비 드롭: 엘리트 3%, 필드 보스 25% (그 사냥터 티어) */
const _harvest_h=harvest;harvest=function(e,full){const was=e.gone,fb=e.gb&&e.gb.field;_harvest_h(e,full);if(was||!M.field||e.noReward)return;const F=FIELD_BY[M.id];if(!F||!F.tiers)return;
  const p=e.elite?0.03:fb?0.25:0.0005;if(Math.random()<p){const T=F.tiers[Math.floor(Math.random()*F.tiers.length)],k=['hook','chain','ring'][Math.floor(Math.random()*3)],v=['v1','v2','v3'][Math.floor(Math.random()*3)];const id=k+'t'+T+v;if(ITEMS[id]){addItem(id,1);toast(ITEMS[id].name+'을(를) 얻었다',2.4);}}
  if(Math.random()<(fb?0.1:e.elite?0.01:0.0002))addItem('blank',1);};
