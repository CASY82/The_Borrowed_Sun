/* ===== 2부 3장 「빛의 시세」 — 솔타르 ===== */
defTheme('soltar',{sky:['#1a0606','#5a1a10'],far:['#2a0e0a','#3a140e'],shape:'city',tiles:{top:'#b8906a',topLt:'#d8b08a',body:'#6a4a34',bodyLt:'#7a5840',bodyDk:'#3a281c'},accent:'#ff7a3a',part:{kind:'rise',col:'#ffb070',sp:0.12,size:1},lightCol:'rgba(255,120,60,A)'});
defTheme('salgu_house',{sky:['#2a140e','#4a2418'],far:['#3a1c14','#4a2418'],shape:'cave',tiles:{top:'#c89a6a',topLt:'#e8be8a',body:'#7a5434',bodyLt:'#8a6040',bodyDk:'#4a321e'},accent:'#ffc07a',lightCol:'rgba(255,170,90,A)'});
defLook('ira',{hs:'nel',hair:['#f4f0ea','#d8d2c8','#a8a298'],coat:['#e8c060','#c09a3a','#7a5e1e'],scarf:['#f0d890','#d0b468','#9a823a'],skin:['#f8d8a8','#e0b480','#a87a50']});
defLook('tclerk',{hs:'braids',hair:['#5a3a2a','#3e281c','#241810'],coat:['#c08a5a','#9a6a40','#5e3e24'],skin:['#eac8a0','#c8a07a','#8a6a4e']});
defLook('porter',{hs:'bart',hair:['#3a3030','#262020','#141010'],coat:['#6a6a6a','#4e4e4e','#303030'],skin:['#9a9a96','#7a7a76','#4e4e4a']});
defLook('sguard',{hair:['#3a2a20','#261c14','#140e08'],coat:['#a06a3a','#7a4e28','#4a2e16'],skin:['#9a9690','#7a7670','#4e4a46']});
defLook('svend',{hs:'scarf',hair:['#6a4a2a','#4a321c','#2a1c0e'],coat:['#8a3a2a','#6a2a1e','#401812'],skin:['#d8b088','#b08a66','#7a5e44']});
Object.assign(NPCNAME,{ira:'살구등의 이라',tclerk:'상회 서기',porter:'등짐꾼',sguard:'호위병',svend:'시장 상인'});
ITEMS.hp3={name:'솔타르 꿀약',type:'use',icon:'potion',color:['#ffc070','#e08a30','#8a4a10'],heal:{hp:900},price:420,desc:'HP를 900 회복한다'};
ITEMS.mp3={name:'홍로 빛병',type:'use',icon:'potion',color:['#ffd0b0','#ff7a4a','#a83a1a'],heal:{L:60},price:380,desc:'광을 60 채운다 · 어딘가 무거운 빛'};
addEntry('p2c2ship',{c:86,r:11,to:'p2c3gate',label:'솔타르 부두에 내리다',hidden:()=>!chDone('p2c2')});
const P3=id=>bDone('p2c3',id);
chapter({id:'p2c3',num:'2부 「긴 밤」 · 3장',title:'빛의 시세',short:'2부 3장',prev:'p2c2',home:'p2c3city',
  party:st=>[{id:'miru',sc:0.82,glow:'255,170,120'}],
  shops:{svend:{line:'손등을 내밀면 인장을… 아, 광닢을 쓰시는군요. 북쪽 분이시네.',list:['hp2','hp3','mp2','mp3',G10.hook,G10.chain,G10.coat]}},
  idle:{porter:'(잿빛 손등에 살구꽃 자국이 스무 개. 상자를 다시 짊어진다.)',sguard:'아가씨, 언덕 위로 가시죠.',tclerk:'대기소의 루센 분들은 제가 맡겠습니다.'},
  maps:[
    {id:'p2c3gate',name:'솔타르 부두 · 성문',cols:110,rows:22,theme:'soltar',bright:0.85,safe:true,ground:18,props:[[6,'ship'],[20,'lamp'],[28,'lamp'],[36,'lamp'],[44,'lamp'],[58,'stall'],[70,'lamp'],[84,'banner'],[100,'banner']],start:{c:6,r:17},
      npcs:[{id:'porter',c:16,r:17},{id:'porter',c:24,r:17},{id:'tclerk',c:92,r:17},{id:'sguard',c:96,r:17}],portals:[{c:106,r:17,to:'p2c3city',label:'성문 안으로',need:'gate'}]},
    {id:'p2c3city',name:'솔타르 · 계단의 도시',cols:120,rows:40,theme:'soltar',bright:0.9,safe:true,ground:37,solids:[[40,30,119,36],[70,22,119,29],[96,14,119,21]],climbs:[[38,29,36,'H'],[68,21,29,'H'],[94,13,21,'H']],
      props:[[8,'house'],[20,'house'],[30,'lamp'],[48,'stall',29],[53,'stall',29],[64,'lamp',29],[76,'lamp',21],[84,'house',21],[100,'pillar',13],[108,'pillar',13]],start:{c:4,r:36},
      npcs:[{id:'svend',c:52,r:29},{id:'porter',c:14,r:36},{id:'sguard',c:110,r:13}],portals:[{c:2,r:36,to:'p2c3gate',label:'부두로'},{c:116,r:13,to:'p2c3house',label:'살구등 가문의 집'}]},
    {id:'p2c3house',name:'살구등 가문의 집',cols:60,rows:20,theme:'salgu_house',bright:0.8,safe:true,ceil:2,ground:17,props:[[8,'shelf'],[22,'pillar'],[38,'pillar'],[50,'lamp']],start:{c:4,r:16},
      npcs:[{id:'ira',c:46,r:16,glow:'255,200,120'},{id:'sguard',c:40,r:16,after:'bell'}],portals:[{c:2,r:16,to:'p2c3city',label:'계단의 도시로'}]}],
  beats:[
    {id:'start',when:{map:'p2c3gate'},card:true,fn:()=>{P.cur='seon';},scene:[
      ['miru','미루','(솔타르는 뜨거웠다. 성문 앞에는 끝이 보이지 않는 긴 줄이 늘어서 있었다. 정작 짐을 나르는 사람들의 손등은 빛나지 않았다.)']],hint:'줄을 따라 성문의 서기에게'},
    {id:'gate',when:{map:'p2c3gate',talk:'tclerk'},scene:[
      ['osa','상회 서기 오사','아가씨. 오신다는 기별은 이미 받았습니다. 이라 님께서 기다리고 계십니다. 동행분도 함께요.'],
      ['miru','미루','저 사람들도 같이 들어가야 해요. 제 배를 타고 온 루센 사람들이에요. 모두 서른두 명. 제가 이름을 걸게요.'],
      ['osa','상회 서기 오사','아가씨. 지금 아가씨의 이름으로는 서른두 분을 모두 감당하기에……. 대기소에 모셔 두겠습니다. 표 없이, 제 이름을 걸고요.']],hint:'성문 안으로 · 계단의 도시'},
    {id:'market',when:{map:'p2c3city',x:[42,66],cond:()=>P.y/TS<31},scene:[
      ['seon','세온','돈은 안 써?'],
      ['miru','미루','돈으로는 빛을 살 수 없으니까요. 여기서는 모든 걸 몸빛으로 계산해요. 생선 한 마리가 반나절, 빵 한 덩이도 반나절. 우리 집안이 그렇게 만들어 놓았어요.']],hint:'시장 한가운데의 시세판'},
    {id:'board',when:{map:'p2c3city',at:{c:60,r:29,label:'시세판'}},scene:[
      ['miru','미루','\'등잔 하나 — 몸빛 열하루.\' 해가 없으니 몸빛도 다시 차오르지 않아요. 그러니 똑같은 등잔 하나에 더 많은 몸빛을 내야 하는 거예요. 그런데 이상해요. 등잔이 너무 많아요.'],
      ['miru','미루','빛을 빌려줄 장부원도 무너졌고, 태양도 없는데…… 대체 이 많은 빛이 어디서 나오는 걸까요?'],
      ['seon','세온','에코가 무서워하고 있어.']],hint:'언덕 꼭대기 · 살구등 가문의 집'},
    {id:'ira',when:{map:'p2c3house',talk:'ira'},scene:[
      ['ira','이라','왔구나. 테리의 배를 몰고 왔더구나. 선원은 몇이나 살아남았느냐.'],
      ['miru','미루','아무도 없어요.'],
      ['ira','이라','이리 가까이 오너라. …누가 네 몸빛을 이 지경이 되도록 가져갔느냐.'],
      ['miru','미루','아무도 가져가지 않았어요. 제가 직접 준 거예요.'],
      ['ira','이라','상회가 그 아이를 붙잡아 주마. 매일 밤 빛병을 하나씩 내어 주지. 이건 누구에게서도 빌려 온 빛이 아니다. 오직 우리 상회가 직접 찾아낸 빛이다.'],
      ['miru','미루','어디서 찾아낸 건데요?'],
      ['ira','이라','가문의 아이라면 마땅히 셈을 알아야 한다. 그런데 너는 그저 주기만 했구나. 이 빛이 어디서 오는지는 묻지 마라. 그저 받아들여라. 할머니로서 네게 바라는 유일한 부탁이다.']],hint:'미루의 방 · 왼쪽 서가 옆'},
    {id:'room',when:{map:'p2c3house',at:{c:10,r:16,label:'미루의 방'}},scene:[
      ['seon','세온','아까 한 말, 미루한테도 다시 해 줘.'],
      ['echo','에코','아무도 안 빌렸어.'],
      ['miru','미루','(아무도 빌리지 않았는데, 모두가 갚아야 하는 것. 일식궁에서 레나가 했던 말이었다.) 아니에요……. 할머니는 그런 분이 아니에요. 계산이 맞지 않는 거래는 절대…….']]},
    {id:'bell',when:{map:'p2c3house'},scene:[
      ['miru','미루','(무거운 종소리가 밤공기를 갈랐다. 언덕 위 의회의 종이 아니었다.)']],hint:'할머니의 방으로!'},
    {id:'east',when:{map:'p2c3house',talk:'sguard'},scene:[
      ['sguard','호위병','동쪽 성벽입니다! 성벽 밖 마을들에서 사람들이 몰려오고 있습니다. 모두 등잔을 들고 있는데, 불빛이 전혀 보이지 않습니다!'],
      ['sguard','호위병','그들 뒤로 거대한 그늘이 밀려오고 있습니다. 검은 해안의 그늘입니다! 지금은…… 바로 성벽 아래까지 들이닥쳤습니다!'],
      ['miru','미루','(미루는 놓치지 않았다. 할머니의 손등이 아주 잠깐 흔들렸다가, 아무 일도 없었다는 듯 고요하게 다시 빛나는 것을.)']],finish:true}],
  finish:{xp:26000,coin:9000,items:[['hp3',5],['inkvial',6]],sub:'동쪽 성벽의 경종이 울렸다. 검은 해안의 그늘이 성벽 아래까지 왔다.',info:'솔타르 시장 상인에게서 물건을 살 수 있다'},
  things(cam){
    if(M.id==='p2c3gate')VillageDetails.queue(cam);
    if(M.id==='p2c3house'){const X=46*TS-cam.x,Y=17*TS-cam.y;StoryArt.table(X+22,Y,32,25);
      StoryArt.bed(10*TS-cam.x,Y,36,33);StoryArt.dark(12*TS-cam.x,Y,12,22);}},
  lights(cam){if(M.id==='p2c3gate'||M.id==='p2c3city'){for(let i=0;i<14;i++){const c=6+i*(M.cols/14);light(c*TS-cam.x,(M.id==='p2c3city'?(c>96?12:c>70?20:c>40?28:34):15)*TS-cam.y,50,'rgba(255,110,60,A)');}}
    if(M.id==='p2c3house')light(46*TS+20-cam.x,16*TS-cam.y,60,'rgba(255,240,210,A)');}
});
